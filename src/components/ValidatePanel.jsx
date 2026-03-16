import React from 'react'
import { Button, Card, SectionLabel, ErrorBox, Spinner, MetricCard, Badge } from './UI'
import styles from './ValidatePanel.module.css'

const STATUS_CONFIG = {
  pending:  { label: '—',  badgeVariant: 'neutral',  icon: null },
  checking: { label: '…',  badgeVariant: 'accent',   icon: 'checking' },
  pass:     { label: 'Pass', badgeVariant: 'success', icon: 'pass' },
  fail:     { label: 'Fail', badgeVariant: 'danger',  icon: 'fail' },
}

function ScenarioIcon({ status }) {
  if (status === 'checking') {
    return (
      <span className={styles.iconWrap} style={{ background: 'var(--color-accent-bg)' }}>
        <Spinner size={12} />
      </span>
    )
  }
  if (status === 'pass') {
    return (
      <span className={styles.iconWrap} style={{ background: 'var(--color-success-bg)', color: 'var(--color-success)' }}>
        ✓
      </span>
    )
  }
  if (status === 'fail') {
    return (
      <span className={styles.iconWrap} style={{ background: 'var(--color-danger-bg)', color: 'var(--color-danger)' }}>
        ✗
      </span>
    )
  }
  return (
    <span className={styles.iconWrap} style={{ background: 'var(--color-surface-2)', color: 'var(--color-text-hint)' }}>
      ·
    </span>
  )
}

export function ValidatePanel({
  scenarios,
  loading,
  error,
  metrics,
  onRecheck,
  onBack,
  onRestart,
}) {
  const allDone = metrics.pending === 0 && metrics.total > 0
  const hasFailed = metrics.fail > 0

  return (
    <div className="fade-in">
      <ErrorBox message={error} />

      {/* Metrics row */}
      {metrics.total > 0 && (
        <div className={styles.metricsRow}>
          <MetricCard value={metrics.total} label="Scenarios" />
          <MetricCard
            value={metrics.pass}
            label="Passed"
            color="var(--color-success)"
          />
          <MetricCard
            value={metrics.fail}
            label="Failed"
            color={metrics.fail > 0 ? 'var(--color-danger)' : undefined}
          />
          <MetricCard
            value={allDone ? `${metrics.passRate}%` : '…'}
            label="Pass rate"
            color={
              allDone
                ? metrics.passRate === 100
                  ? 'var(--color-success)'
                  : metrics.passRate >= 60
                  ? 'var(--color-warning)'
                  : 'var(--color-danger)'
                : undefined
            }
          />
        </div>
      )}

      {/* Scenarios list */}
      <Card>
        <SectionLabel>Scenario checklist</SectionLabel>

        {loading && scenarios.length === 0 && (
          <div className={styles.loadingRow}>
            <Spinner />
            <span>Generating validation scenarios…</span>
          </div>
        )}

        {scenarios.length > 0 && (
          <ul className={styles.scenarioList}>
            {scenarios.map((s, i) => (
              <li key={s.id ?? i} className={styles.scenarioItem}>
                <ScenarioIcon status={s.status} />
                <div className={styles.scenarioBody}>
                  <div className={styles.scenarioText}>{s.scenario}</div>
                  {s.expected && (
                    <div className={styles.expected}>Expected: {s.expected}</div>
                  )}
                  {s.verdict && (
                    <div
                      className={`${styles.verdict} ${
                        s.status === 'pass' ? styles.verdictPass : styles.verdictFail
                      }`}
                    >
                      {s.verdict}
                    </div>
                  )}
                </div>
                <Badge variant={STATUS_CONFIG[s.status]?.badgeVariant ?? 'neutral'}>
                  {STATUS_CONFIG[s.status]?.label ?? '—'}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {/* Pass rate summary message */}
      {allDone && (
        <div
          className={`${styles.summary} ${
            metrics.passRate === 100
              ? styles.summarySuccess
              : metrics.passRate >= 60
              ? styles.summaryWarning
              : styles.summaryDanger
          }`}
        >
          {metrics.passRate === 100
            ? 'All scenarios passed. Your specification looks solid.'
            : metrics.passRate >= 60
            ? `${metrics.fail} scenario${metrics.fail > 1 ? 's' : ''} failed. Review edge cases and re-validate.`
            : `${metrics.fail} of ${metrics.total} scenarios failed. Consider refining the specification.`}
        </div>
      )}

      <div className={styles.actions}>
        {allDone && hasFailed && (
          <Button onClick={onRecheck}>Re-verify failed →</Button>
        )}
        <Button variant="secondary" onClick={onBack}>← Edit plan</Button>
        <Button variant="secondary" onClick={onRestart}>Start over</Button>
      </div>
    </div>
  )
}
