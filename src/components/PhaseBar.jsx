import React from 'react'
import { PHASES } from '../hooks/useFactory'
import styles from './PhaseBar.module.css'

const PHASE_LABELS = [
  { num: '01', label: 'Specify' },
  { num: '02', label: 'Plan' },
  { num: '03', label: 'Validate' },
]

export function PhaseBar({ phase, setPhase, planReady, validationReady }) {
  const canNavigate = [true, planReady, validationReady]

  return (
    <nav className={styles.bar} aria-label="Factory phases">
      {PHASE_LABELS.map((p, i) => (
        <React.Fragment key={i}>
          <button
            className={`${styles.phase} ${phase === i ? styles.active : ''} ${!canNavigate[i] ? styles.disabled : ''}`}
            onClick={() => canNavigate[i] && setPhase(i)}
            disabled={!canNavigate[i]}
            aria-current={phase === i ? 'step' : undefined}
          >
            <span className={styles.num}>{p.num}</span>
            <span className={styles.label}>{p.label}</span>
          </button>
          {i < PHASE_LABELS.length - 1 && (
            <span className={styles.sep} aria-hidden>›</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  )
}
