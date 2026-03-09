import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Banner from '../../components/Banner/Banner';
import OptimizedPicture from '../../components/OptimizedPicture/OptimizedPicture';
import styles from './Events.module.css';
import { getEvents } from '../../services/api';
import { normalizeList, getFileUrl } from '../../utils/strapi';
import staticEvents from '../../data/events.json';

const toAssetPath = (file) => `assets/events/${file}`;

function getPreviewImage(event) {
  const imgs = event.images;
  if (!imgs || !imgs.length) return null;
  const first = imgs[0];
  if (typeof first === 'object' && first.url) return getFileUrl(first.url);
  const file = typeof first === 'string' ? first.split('/').pop() : first;
  return toAssetPath(file);
}

function getPreviewAlt(event) {
  return `${event.title || 'Event'} preview`;
}

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getEvents()
      .then((raw) => {
        if (cancelled) return;
        const list = normalizeList(raw);
        setEvents(list.length ? list : staticEvents.map((e) => ({ ...e, id: String(e.id) })));
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err);
          setEvents(staticEvents.map((e) => ({ ...e, id: String(e.id) })));
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  return (
    <>
      <Helmet>
        <title>TWIG • Events</title>
        <meta
          name="description"
          content="See our upcoming TWIG events and activities."
        />
      </Helmet>

      <Banner
        title="Events"
        subtitle="Join us at our next gathering, workshop, or meetup."
      />

      <section className={styles.wrapper}>
        <div className="container">
          {loading && (
            <p className={styles.loading} aria-live="polite">Loading events…</p>
          )}
          {error && (
            <p className={styles.error} role="alert">
              Showing cached events. Could not load from server.
            </p>
          )}
          <div className={styles.cards}>
            {events.map((e) => {
              const previewSrc = getPreviewImage(e);
              if (!previewSrc) return null;
              return (
                <Link key={e.id} to={`/events/${e.id}`} className={styles.cardLink}>
                  <div className={styles.card}>
                    <div className={styles.imageWrapper}>
                      <OptimizedPicture
                        src={previewSrc}
                        alt={getPreviewAlt(e)}
                        className={styles.preview}
                        sizes="(max-width: 600px) 100vw, 480px"
                        style={{ width: '100%', height: '180px' }}
                      />
                    </div>
                    <div className={styles.cardContent}>
                      <h3>{e.title}</h3>
                      <p><strong>Date:</strong> {e.date}</p>
                      <p><strong>Location:</strong> {e.location}</p>
                      <p>{e.summary}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
