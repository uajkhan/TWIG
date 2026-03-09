import React from 'react'
import styles from './Banner.module.css'

/**
 * A full‑width translucent banner with background pattern,
 * dark text, optional subtitle, and optional custom children (e.g. CTA).
 */
export default function Banner({ title, subtitle, children }) {
  return (
    <section className={styles.banner}>
      <div className="container">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {children}
      </div>
    </section>
  )
}
