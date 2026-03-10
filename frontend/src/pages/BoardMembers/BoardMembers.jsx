import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Banner from '../../components/Banner/Banner';
import board1 from '../../assets/board1.png';
import board2 from '../../assets/board2.png';
import styles from './BoardMembers.module.css';
import { getBoardMembers } from '../../services/api';
import { normalizeList, getFileUrl } from '../../utils/strapi';
import staticBoard from '../../data/board.json';

const imageMap = {
  'board1.png': board1,
  'board2.png': board2,
};

function getPhotoSrc(member) {
  const photo = member.photo;
  if (photo?.url) return getFileUrl(photo.url);
  const fn = member.photoFilename || member.photo;
  if (typeof fn === 'string') return imageMap[fn] || null;
  return null;
}

export default function BoardMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getBoardMembers()
      .then((raw) => {
        if (cancelled) return;
        const list = normalizeList(raw);
        setMembers(list.length ? list : staticBoard);
      })
      .catch(() => {
        if (!cancelled) setMembers(staticBoard);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  return (
    <>
      <Helmet>
        <title>TWIG • Board Members</title>
        <meta name="description" content="Meet the leadership team of TWIG." />
      </Helmet>

      <Banner
        title="Our Board"
        subtitle="Dedicated leaders guiding TWIG's mission."
      />

      <section className={styles.wrapper}>
        <div className="container">
          {loading && (
            <p className={styles.loading} aria-live="polite">Loading board…</p>
          )}
          <div className={styles.cards}>
            {members.map((member) => {
              const photoSrc = getPhotoSrc(member);
              const dynamicStyles = {
                '--member-photo-size': `${member.photoSize || 120}px`,
                '--member-role-size': `${member.roleFontSize || 1.6}rem`,
                '--member-name-size': `${member.nameFontSize || 1.1}rem`,
                '--member-role-color': member.roleColor || 'var(--color-java-dark)'
              };

              return (
                <article key={member.id} className={styles.card} style={dynamicStyles}>
                  <div className={styles.photoWrapper}>
                    {photoSrc ? (
                      <img
                        src={photoSrc}
                        alt={member.name}
                        className={styles.photo}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className={styles.photoPlaceholder} aria-hidden="true" />
                    )}
                  </div>
                  <p className={styles.role}>{member.role}</p>
                  <h3 className={styles.name}>{member.name}</h3>
                  {member.bio && <p className={styles.bio}>{member.bio}</p>}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
