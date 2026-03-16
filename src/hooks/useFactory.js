import { useState, useCallback } from 'react'
import { callClaude, parseJSON } from '../lib/claude'
import { buildPlanPrompt, buildScenariosPrompt, buildVerifyPrompt } from '../lib/prompts'

export const PHASES = {
  SPECIFY: 0,
  PLAN: 1,
  VALIDATE: 2,
}

const INITIAL_STEPS = [
  'User visits registration page',
  'User submits email and password',
  'System sends verification email',
]

export function useFactory() {
  // Phase
  const [phase, setPhase] = useState(PHASES.SPECIFY)

  // Specification
  const [freetext, setFreetext] = useState('')
  const [steps, setSteps] = useState(INITIAL_STEPS)

  // Plan
  const [planText, setPlanText] = useState('')
  const [planLoading, setPlanLoading] = useState(false)
  const [planError, setPlanError] = useState(null)

  // Validation
  const [scenarios, setScenarios] = useState([])
  const [valLoading, setValLoading] = useState(false)
  const [valError, setValError] = useState(null)

  // ── Step management ──────────────────────────────────────────────────────

  const addStep = useCallback(() => {
    setSteps((prev) => [...prev, ''])
  }, [])

  const updateStep = useCallback((index, value) => {
    setSteps((prev) => prev.map((s, i) => (i === index ? value : s)))
  }, [])

  const removeStep = useCallback((index) => {
    setSteps((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== index) : prev))
  }, [])

  const moveStep = useCallback((index, direction) => {
    setSteps((prev) => {
      const next = [...prev]
      const target = index + direction
      if (target < 0 || target >= next.length) return prev
      ;[next[index], next[target]] = [next[target], next[index]]
      return next
    })
  }, [])

  // ── Phase 2: Generate plan ───────────────────────────────────────────────

  const generatePlan = useCallback(async () => {
    const cleanSteps = steps.filter((s) => s.trim())
    if (!freetext.trim() && cleanSteps.length === 0) {
      setPlanError('Please add a description or at least one step.')
      return
    }

    setPlanLoading(true)
    setPlanError(null)
    setPlanText('')
    setPhase(PHASES.PLAN)

    try {
      const prompt = buildPlanPrompt({ freetext, steps: cleanSteps })
      const result = await callClaude(prompt, 1200)
      setPlanText(result)
    } catch (err) {
      setPlanError(err.message)
    } finally {
      setPlanLoading(false)
    }
  }, [freetext, steps])

  // ── Phase 3: Generate & verify scenarios ────────────────────────────────

  const generateScenarios = useCallback(async () => {
    const cleanSteps = steps.filter((s) => s.trim())
    setValLoading(true)
    setValError(null)
    setScenarios([])
    setPhase(PHASES.VALIDATE)

    try {
      const prompt = buildScenariosPrompt({ freetext, steps: cleanSteps, planText })
      const raw = await callClaude(prompt, 800)
      const parsed = parseJSON(raw)

      const initial = parsed.map((s) => ({
        ...s,
        status: 'pending',
        verdict: '',
      }))
      setScenarios(initial)
      setValLoading(false)

      // Auto-verify each scenario sequentially
      for (let i = 0; i < initial.length; i++) {
        await verifyScenarioAt(i, initial, freetext, planText, cleanSteps)
      }
    } catch (err) {
      setValError(err.message)
      setValLoading(false)
    }
  }, [freetext, steps, planText])

  const verifyScenarioAt = useCallback(
    async (index, currentScenarios, ft, plan, cleanSteps) => {
      const s = currentScenarios[index]
      if (!s) return

      setScenarios((prev) =>
        prev.map((sc, i) => (i === index ? { ...sc, status: 'checking', verdict: '' } : sc))
      )

      try {
        const prompt = buildVerifyPrompt({
          freetext: ft,
          steps: cleanSteps,
          planText: plan,
          scenario: s.scenario,
          expected: s.expected,
        })
        const raw = await callClaude(prompt, 300)
        const result = parseJSON(raw)

        setScenarios((prev) =>
          prev.map((sc, i) =>
            i === index
              ? { ...sc, status: result.result === 'pass' ? 'pass' : 'fail', verdict: result.reason }
              : sc
          )
        )
      } catch {
        setScenarios((prev) =>
          prev.map((sc, i) =>
            i === index ? { ...sc, status: 'fail', verdict: 'Verification error — please retry.' } : sc
          )
        )
      }
    },
    []
  )

  const recheckFailed = useCallback(async () => {
    const cleanSteps = steps.filter((s) => s.trim())
    const failedIdxs = scenarios.map((s, i) => (s.status === 'fail' ? i : -1)).filter((i) => i >= 0)
    const snapshot = [...scenarios]
    for (const i of failedIdxs) {
      await verifyScenarioAt(i, snapshot, freetext, planText, cleanSteps)
    }
  }, [scenarios, freetext, planText, steps, verifyScenarioAt])

  // ── Metrics ──────────────────────────────────────────────────────────────

  const metrics = {
    total: scenarios.length,
    pass: scenarios.filter((s) => s.status === 'pass').length,
    fail: scenarios.filter((s) => s.status === 'fail').length,
    pending: scenarios.filter((s) => s.status === 'pending' || s.status === 'checking').length,
  }
  metrics.passRate =
    metrics.total > 0 && metrics.pending === 0
      ? Math.round((metrics.pass / metrics.total) * 100)
      : null

  return {
    // Phase
    phase,
    setPhase,
    // Spec
    freetext,
    setFreetext,
    steps,
    addStep,
    updateStep,
    removeStep,
    moveStep,
    // Plan
    planText,
    planLoading,
    planError,
    generatePlan,
    // Validation
    scenarios,
    valLoading,
    valError,
    generateScenarios,
    recheckFailed,
    metrics,
  }
}
