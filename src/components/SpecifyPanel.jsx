import React from 'react'
import { Button, Card, SectionLabel, ErrorBox } from './UI'
import styles from './SpecifyPanel.module.css'

export function SpecifyPanel({
  freetext,
  setFreetext,
  steps,
  addStep,
  updateStep,
  removeStep,
  moveStep,
  onGenerate,
  loading,
  error,
}) {
  const canSubmit = freetext.trim() || steps.some((s) => s.trim())

  return (
    <div className="fade-in">
      <ErrorBox message={error} />

      <Card>
        <SectionLabel>Free-text description</SectionLabel>
        <p className={styles.hint}>Describe what the system should do in plain English</p>
        <textarea
          className={styles.textarea}
          rows={5}
          value={freetext}
          onChange={(e) => setFreetext(e.target.value)}
          placeholder="e.g. A user authentication system where users register with email and password, verify their email, then log in to access a personalized dashboard…"
        />
      </Card>

      <Card>
        <SectionLabel>Structured steps</SectionLabel>
        <p className={styles.hint}>Break down the key user/system interactions step by step</p>

        <ol className={styles.stepsList}>
          {steps.map((step, i) => (
            <li key={i} className={styles.stepRow}>
              <span className={styles.stepNum}>{i + 1}</span>
              <input
                type="text"
                className={styles.stepInput}
                value={step}
                onChange={(e) => updateStep(i, e.target.value)}
                placeholder={`Step ${i + 1}…`}
              />
              <div className={styles.stepActions}>
                <button
                  className={styles.iconBtn}
                  onClick={() => moveStep(i, -1)}
                  disabled={i === 0}
                  title="Move up"
                  aria-label="Move step up"
                >↑</button>
                <button
                  className={styles.iconBtn}
                  onClick={() => moveStep(i, 1)}
                  disabled={i === steps.length - 1}
                  title="Move down"
                  aria-label="Move step down"
                >↓</button>
                <button
                  className={`${styles.iconBtn} ${styles.removeBtn}`}
                  onClick={() => removeStep(i)}
                  disabled={steps.length <= 1}
                  title="Remove"
                  aria-label="Remove step"
                >×</button>
              </div>
            </li>
          ))}
        </ol>

        <button className={styles.addStepBtn} onClick={addStep}>
          + Add step
        </button>
      </Card>

      <div className={styles.actions}>
        <Button
          onClick={onGenerate}
          disabled={!canSubmit || loading}
        >
          {loading ? 'Generating…' : 'Generate implementation plan →'}
        </Button>
      </div>
    </div>
  )
}
