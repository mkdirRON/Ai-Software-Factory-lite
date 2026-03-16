import React from 'react'
import { Header } from './components/Header'
import { PhaseBar } from './components/PhaseBar'
import { SpecifyPanel } from './components/SpecifyPanel'
import { PlanPanel } from './components/PlanPanel'
import { ValidatePanel } from './components/ValidatePanel'
import { useFactory, PHASES } from './hooks/useFactory'
import styles from './App.module.css'

export default function App() {
  const factory = useFactory()

  const {
    phase, setPhase,
    freetext, setFreetext,
    steps, addStep, updateStep, removeStep, moveStep,
    planText, planLoading, planError, generatePlan,
    scenarios, valLoading, valError, generateScenarios, recheckFailed,
    metrics,
  } = factory

  function handleRestart() {
    setPhase(PHASES.SPECIFY)
  }

  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.main}>
        <PhaseBar
          phase={phase}
          setPhase={setPhase}
          planReady={!!planText}
          validationReady={scenarios.length > 0}
        />

        {phase === PHASES.SPECIFY && (
          <SpecifyPanel
            freetext={freetext}
            setFreetext={setFreetext}
            steps={steps}
            addStep={addStep}
            updateStep={updateStep}
            removeStep={removeStep}
            moveStep={moveStep}
            onGenerate={generatePlan}
            loading={planLoading}
            error={planError}
          />
        )}

        {phase === PHASES.PLAN && (
          <PlanPanel
            planText={planText}
            loading={planLoading}
            error={planError}
            freetext={freetext}
            steps={steps}
            onValidate={generateScenarios}
            onBack={() => setPhase(PHASES.SPECIFY)}
          />
        )}

        {phase === PHASES.VALIDATE && (
          <ValidatePanel
            scenarios={scenarios}
            loading={valLoading}
            error={valError}
            metrics={metrics}
            onRecheck={recheckFailed}
            onBack={() => setPhase(PHASES.PLAN)}
            onRestart={handleRestart}
          />
        )}
      </main>
    </div>
  )
}
