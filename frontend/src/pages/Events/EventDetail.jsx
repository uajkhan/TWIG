import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Banner from '../../components/Banner/Banner';
import OptimizedPicture from '../../components/OptimizedPicture/OptimizedPicture';
import staticEvents from '../../data/events.json';
import { getEvent } from '../../services/api';
import { normalizeOne, getFileUrl } from '../../utils/strapi';
import styles from './EventDetail.module.css';

const toAssetPath = (file) => `assets/events/${file}`;

function getImageSrc(img) {
  if (typeof img === 'object' && img?.url) return getFileUrl(img.url);
  const file = typeof img === 'string' ? img.split('/').pop() : img;
  return toAssetPath(file);
}

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const fallback = staticEvents.find((e) => String(e.id) === id);
    getEvent(id)
      .then((raw) => {
        if (cancelled) return;
        const doc = normalizeOne(raw);
        setEvent(doc || (fallback ? { ...fallback, id: String(fallback.id) } : null));
      })
      .catch(() => {
        if (!cancelled) {
          setEvent(fallback ? { ...fallback, id: String(fallback.id) } : null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return (
      <section className={styles.wrapper}>
        <div className="container">
          <p aria-live="polite">Loading event…</p>
        </div>
      </section>
    );
  }

  if (!event) {
    return (
      <section className={styles.wrapper}>
        <div className="container">
          <p>Event not found.</p>
          <button type="button" onClick={() => navigate('/events')}>Back to Events</button>
        </div>
      </section>
    );
  }

  const images = event.images || [];
  const imageList = Array.isArray(images) ? images : [];
  const next = () => setIdx((i) => (i + 1) % Math.max(imageList.length, 1));
  const prev = () =>
    setIdx((i) => (i - 1 + imageList.length) % Math.max(imageList.length, 1));

  const imgSrc = imageList.length
    ? getImageSrc(imageList[idx])
    : toAssetPath('generalMeeting1.jpg');

  return (
    <>
      <Helmet>
        <title>TWIG • {event.title}</title>
        <meta name="description" content={event.summary || event.title} />
      </Helmet>

      <Banner
        title={event.title}
        subtitle={`${event.date || ''} ${event.date && event.location ? '•' : ''} ${event.location || ''}`.trim() || 'Event'}
      />

      <section className={styles.wrapper}>
        <div className="container">
          <p className={styles.summary}>{event.summary}</p>

          <div className={styles.carousel}>
            <button type="button" onClick={prev} className={styles.nav} aria-label="Previous image">&larr;</button>
            <div className={styles.imageContainer}>
              <OptimizedPicture
                src={imgSrc}
                alt={`${event.title} slide ${idx + 1}`}
                sizes="(max-width: 768px) 100vw, 720px"
              />
            </div>
            <button type="button" onClick={next} className={styles.nav} aria-label="Next image">&rarr;</button>
          </div>

          <Link to="/events" className={styles.back}>
            ← Back to Events
          </Link>
        </div>
      </section>
    </>
  );
}
