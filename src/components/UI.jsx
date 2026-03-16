import React from 'react'
import styles from './UI.module.css'

// ── Spinner ──────────────────────────────────────────────────────────────────

export function Spinner({ size = 16 }) {
  return (
    <span
      className={styles.spinner}
      style={{ width: size, height: size }}
      aria-label="Loading"
    />
  )
}

// ── Button ───────────────────────────────────────────────────────────────────

export function Button({ children, variant = 'primary', disabled, onClick, type = 'button', ...rest }) {
  return (
    <button
      type={type}
      className={`${styles.btn} ${styles[`btn_${variant}`]}`}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  )
}

// ── Card ─────────────────────────────────────────────────────────────────────

export function Card({ children, className = '' }) {
  return <div className={`${styles.card} ${className}`}>{children}</div>
}

// ── SectionLabel ─────────────────────────────────────────────────────────────

export function SectionLabel({ children }) {
  return <p className={styles.sectionLabel}>{children}</p>
}

// ── Badge ────────────────────────────────────────────────────────────────────

export function Badge({ children, variant = 'neutral' }) {
  return <span className={`${styles.badge} ${styles[`badge_${variant}`]}`}>{children}</span>
}

// ── ErrorBox ─────────────────────────────────────────────────────────────────

export function ErrorBox({ message }) {
  if (!message) return null
  return <div className={styles.errorBox}>{message}</div>
}

// ── MetricCard ───────────────────────────────────────────────────────────────

export function MetricCard({ value, label, color }) {
  return (
    <div className={styles.metricCard}>
      <div className={styles.metricVal} style={color ? { color } : {}}>
        {value ?? '—'}
      </div>
      <div className={styles.metricLabel}>{label}</div>
    </div>
  )
}
