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
  photoSize,
  roleFontSize,
  nameFontSize,
  roleColor,
  bio,
  className = '' 
}) {
  const cardStyle = {
    ...(hoverImg ? { '--hover-img': `url(${hoverImg})` } : {}),
    ...(titleColor ? { '--title-color': titleColor } : {}),
    ...(accentColor ? { '--accent-color': accentColor } : {}),
    ...(photoSize ? { '--member-photo-size': `${photoSize}px` } : {}),
    ...(roleFontSize ? { '--member-role-size': `${roleFontSize}rem` } : {}),
    ...(nameFontSize ? { '--member-name-size': `${nameFontSize}rem` } : {}),
    ...(roleColor ? { '--member-role-color': roleColor } : {}),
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
      {bio && <p className={styles.bio}>{bio}</p>}
      {children}
    </div>
  );
}
