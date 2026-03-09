import React from 'react';
import styles from './PageSection.module.css';

/**
 * A reusable wrapper for standard page sections.
 * Ensures consistent padding and container constraints.
 */
export default function PageSection({ 
  title, 
  description, 
  children, 
  className = '', 
  bgStyle = 'white' // 'white' | 'gray'
}) {
  const bgClass = bgStyle === 'gray' ? styles.bgGray : styles.bgWhite;
  
  return (
    <section className={`${styles.section} ${bgClass} ${className}`.trim()}>
      <div className="container">
        {(title || description) && (
          <div className={styles.header}>
            {title && <h2>{title}</h2>}
            {description && <p>{description}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
