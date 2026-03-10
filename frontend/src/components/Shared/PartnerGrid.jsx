import React from 'react';
import styles from './PartnerGrid.module.css';

export default function PartnerGrid({ partners }) {
  if (!partners || !partners.length) return null;

  return (
    <div className={styles.partnersGrid}>
      {partners.map(({ slug, label, logoSize }) => {
        const isStrapUrl = slug && (slug.startsWith('http') || slug.startsWith('/uploads'));

        return (
          <div key={slug || label} className={styles.partner}>
            {isStrapUrl ? (
              <img
                src={slug}
                alt={`${label} logo`}
                style={logoSize ? { height: `${logoSize}px`, width: 'auto' } : { maxHeight: '60px', width: 'auto' }}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <picture>
                <source
                  type="image/avif"
                  srcSet={`/optimized/partners/${slug}/${slug}-80.avif 80w, /optimized/partners/${slug}/${slug}-160.avif 160w, /optimized/partners/${slug}/${slug}-320.avif 320w`}
                />
                <source
                  type="image/webp"
                  srcSet={`/optimized/partners/${slug}/${slug}-80.webp 80w, /optimized/partners/${slug}/${slug}-160.webp 160w, /optimized/partners/${slug}/${slug}-320.webp 320w`}
                />
                <img
                  src={`/optimized/partners/${slug}/${slug}-80.png`}
                  srcSet={`/optimized/partners/${slug}/${slug}-80.png 80w, /optimized/partners/${slug}/${slug}-160.png 160w, /optimized/partners/${slug}/${slug}-320.png 320w`}
                  sizes="(max-width: 480px) 120px, 160px"
                  alt={`${label} logo`}
                  style={logoSize ? { height: `${logoSize}px`, width: 'auto' } : undefined}
                  width={!logoSize ? '160' : undefined}
                  height={!logoSize ? '48' : undefined}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            )}
          </div>
        );
      })}
    </div>
  );
}
