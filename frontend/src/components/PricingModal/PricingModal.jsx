// src/components/PricingModal/PricingModal.jsx
import React from 'react';
import styles from './PricingModal.module.css';

export default function PricingModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button className={styles.close} onClick={onClose}>×</button>
        <h2>Membership Details</h2>
        <p>
          TWIG offers yearly membership for <strong>1,400,000 UZS</strong>, which includes:
        </p>
        <ul>
          <li><strong>1,100,000 UZS</strong> – Standard annual membership fee</li>
          <li><strong>300,000 UZS</strong> – Charity contribution (supporting local initiatives)</li>
        </ul>
        <p>
          Your membership helps sustain our group activities and contributes to meaningful causes in Uzbekistan.
        </p>
      </div>
    </div>
  );
}
