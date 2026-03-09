import React from 'react';
import styles from './InfoCard.module.css';

export default function InfoCard({ 
  title, 
  body, 
  children, 
  hoverImg, 
  icon, 
  titleColor,
  accentColor,
  className = '' 
}) {
  const cardStyle = {
    ...(hoverImg ? { '--hover-img': `url(${hoverImg})` } : {}),
    ...(titleColor ? { '--title-color': titleColor } : {}),
    ...(accentColor ? { '--accent-color': accentColor } : {}),
  };
  const classes = `${styles.card} ${hoverImg ? styles.hasHoverImg : ''} ${className}`.trim();

  return (
    <div className={classes} style={cardStyle}>
      {icon && (
        <div className={styles.iconWrapper}>
          <img src={icon} alt="" aria-hidden="true" loading="lazy" />
        </div>
      )}
      {title && <h3 className={styles.title}>{title}</h3>}
      {title && <div className={styles.accentBar} />}
      {body && <p>{body}</p>}
      {children}
    </div>
  );
}
