/**
 * Build the prompt for generating an implementation plan.
 */
export function buildPlanPrompt({ freetext, steps }) {
  const stepsSection =
    steps.length > 0
      ? '\n\nStructured steps:\n' + steps.map((s, i) => `${i + 1}. ${s}`).join('\n')
      : ''

  return `You are an AI Software Factory agent. Given the following system specification, produce a concise implementation plan.

Structure your response with these exact sections using markdown headers:
## Overview
## Components
## Data Model
## Key Interfaces
## Edge Cases & Constraints

Rules:
- 3–5 bullet points per section
- Be specific and actionable
- No filler or preamble — start directly with "## Overview"

Specification:
${freetext}${stepsSection}`
}

/**
 * Build the prompt for generating validation scenarios.
 */
export function buildScenariosPrompt({ freetext, steps, planText }) {
  const stepsSection =
    steps.length > 0
      ? '\n\nStructured steps:\n' + steps.map((s, i) => `${i + 1}. ${s}`).join('\n')
      : ''

  return `You are a validation engineer in an AI Software Factory. Given the specification and implementation plan below, generate exactly 6 realistic end-to-end validation scenarios that test distinct behaviors of the system.

Specification:
${freetext}${stepsSection}

Implementation Plan:
${planText}

Respond ONLY with a valid JSON array of 6 objects. No markdown, no preamble, no trailing text.
Schema: [{ "id": 1, "scenario": "one-sentence description of what is being tested", "expected": "one sentence describing what success looks like" }]`
}

/**
 * Build the prompt for verifying a single scenario.
 */
export function buildVerifyPrompt({ freetext, planText, scenario, expected }) {
  return `You are a validation AI agent. Evaluate whether the following scenario would PASS or FAIL given the system specification and plan.

Specification: ${freetext.slice(0, 400)}
Plan (excerpt): ${planText.slice(0, 800)}

Scenario: ${scenario}
Expected outcome: ${expected}

Consider: Is this scenario feasible given the described components and data model? Are there obvious gaps?

Respond ONLY with a valid JSON object. No markdown, no preamble.
Schema: { "result": "pass" | "fail", "reason": "one sentence explanation" }`
}
