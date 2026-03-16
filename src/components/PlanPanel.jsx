import React from 'react'
import ReactMarkdown from 'react-markdown'
import { Button, Card, SectionLabel, ErrorBox, Spinner } from './UI'
import styles from './PlanPanel.module.css'

export function PlanPanel({
  planText,
  loading,
  error,
  freetext,
  steps,
  onValidate,
  onBack,
}) {
  const cleanSteps = steps.filter((s) => s.trim())

  return (
    <div className="fade-in">
      <ErrorBox message={error} />

      {/* Spec summary */}
      <Card>
        <SectionLabel>Specification summary</SectionLabel>
        <div className={styles.specSummary}>
          {freetext && <p><strong>Description:</strong> {freetext}</p>}
          {cleanSteps.length > 0 && (
            <p className={styles.stepsLine}>
              <strong>Steps:</strong>{' '}
              {cleanSteps.join(' → ')}
            </p>
          )}
        </div>
      </Card>

      {/* Plan output */}
      <Card>
        <SectionLabel>Implementation plan</SectionLabel>

        {loading ? (
          <div className={styles.loadingRow}>
            <Spinner />
            <span>AI agent generating plan…</span>
          </div>
        ) : planText ? (
          <div className={styles.planBody}>
            <ReactMarkdown>{planText}</ReactMarkdown>
          </div>
        ) : null}
      </Card>

      {!loading && planText && (
        <div className={styles.actions}>
          <Button onClick={onValidate}>Run scenario validation →</Button>
          <Button variant="secondary" onClick={onBack}>← Edit spec</Button>
        </div>
      )}
    </div>
  )
}
