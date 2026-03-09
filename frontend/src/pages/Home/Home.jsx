import React from 'react';
import { Helmet } from 'react-helmet';
import HomeCarousel from '../../components/HomeCarousel/HomeCarousel';
import InfoCard from '../../components/Shared/InfoCard';
import PartnerGrid from '../../components/Shared/PartnerGrid';
import styles from './Home.module.css';
import { getPartners } from '../../services/api';
import { normalizeList, getFileUrl } from '../../utils/strapi';

// Hover images are used as CSS backgrounds on hover
import visionHover from '../../assets/vision.jpg';
import missionHover from '../../assets/mission.jpeg';

export default function Home() {
  const [partners, setPartners] = React.useState([]);

  React.useEffect(() => {
    getPartners().then(raw => {
      const list = normalizeList(raw);
      if (list.length) {
        setPartners(list.map(p => ({
          slug: p.logo?.url ? getFileUrl(p.logo.url) : p.logo,
          label: p.name
        })));
      }
    }).catch(() => {});
  }, []);

  const infoCards = [
    {
      title: 'Our Vision',
      body: 'To create a vibrant, inclusive community where international women in Uzbekistan feel connected, supported, and empowered.',
      hoverImg: visionHover,
      titleColor: 'var(--color-froly)', /* Pink */
    },
    {
      title: 'Our Mission',
      body: 'To foster friendship, cultural exchange, and personal growth through social connection, support, and community engagement.',
      hoverImg: missionHover,
      titleColor: 'var(--color-froly)', /* Also Pink on twig.uz */
    },
  ];

  return (
    <>
      <Helmet>
        <title>TWIG • Home</title>
        <meta
          name="description"
          content="Welcome to TWIG – connect and support international women in Uzbekistan."
        />
        {/* Preload LCP hero with responsive AVIF set */}
        <link
          rel="preload"
          as="image"
          href="/optimized/carousel/carousel-800.jpg"
          imagesrcset="/optimized/carousel/carousel-800.avif 800w, /optimized/carousel/carousel-1200.avif 1200w, /optimized/carousel/carousel-1600.avif 1600w"
          imagesizes="100vw"
          fetchpriority="high"
        />
      </Helmet>

      {/* 1) Hero Carousel */}
      <section className={`${styles.hero} homeHero`}>
        <HomeCarousel />
      </section>

      {/* 2) Welcome Banner */}
      <section className={styles.welcomeBanner}>
        <div className="container">
          <h1>Welcome to TWIG</h1>
          <p>Your community for international women in Uzbekistan.</p>
          <a href="/membership" className={styles.cta}>
            Apply now
          </a>
        </div>
      </section>

      {/* 3) What is TWIG section */}
      <section className={styles.whatSection}>
        <div className="container">
          <h2>What is TWIG</h2>
          <div className={styles.whatText}>
            <p>
              The Tashkent Women's International Group (TWIG) has grown with time,
              but our foundation remains the same: a welcoming community of
              international women in Uzbekistan, dedicated to connection,
              mutual support, and cross-cultural friendship.
            </p>
            <p>
              We host monthly cultural meet-ups, professional workshops, and
              charitable initiatives, always in a spirit of inclusivity and
              compassion. Whether you’re new to Tashkent or a long-term resident,
              TWIG offers a place to feel at home.
            </p>
          </div>
        </div>
      </section>

      {/* 4) Vision & Mission Cards */}
      <section className={styles.infoSection}>
        <div className="container">
          <div className={styles.cards}>
            {infoCards.map(({ title, body, hoverImg, titleColor }) => (
              <InfoCard
                key={title}
                title={title}
                body={body}
                hoverImg={hoverImg}
                titleColor={titleColor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5) Partners Banner */}
      <section className={styles.partnersBanner}>
        <div className="container">
          <h2>Our Partners</h2>
        </div>
      </section>

      {/* 6) Partners Grid */}
      <section className={styles.partnersSection}>
        <div className="container">
          <PartnerGrid partners={partners.length ? partners : [
            { slug: 'hyatt-logo', label: 'Hyatt' },
            { slug: 'radisson', label: 'Radisson' },
            { slug: 'wyndam-removebg-preview', label: 'Wyndham' },
            { slug: 'rmada', label: 'Ramada' },
            { slug: 'swiss', label: 'swiss' },
            { slug: 'output-onlinepngtools', label: 'Partner' },
          ]} />
        </div>
      </section>
    </>
  );
}
