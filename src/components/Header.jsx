import React from 'react'
import styles from './Header.module.css'

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" rx="7" fill="#185FA5"/>
            <rect x="7" y="9" width="18" height="3" rx="1.5" fill="white" opacity="0.9"/>
            <rect x="7" y="14.5" width="13" height="3" rx="1.5" fill="white" opacity="0.7"/>
            <rect x="7" y="20" width="9" height="3" rx="1.5" fill="white" opacity="0.5"/>
          </svg>
          <span className={styles.wordmark}>AI Software Factory</span>
          <span className={styles.tag}>lite</span>
        </div>
        <p className={styles.subtitle}>Specify → Plan → Validate</p>
      </div>
    </header>
  )
}
