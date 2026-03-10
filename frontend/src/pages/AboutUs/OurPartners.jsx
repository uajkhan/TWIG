import React from 'react';
import { Helmet } from 'react-helmet';
import Banner from '../../components/Banner/Banner';
import PartnerGrid from '../../components/Shared/PartnerGrid';
import styles from './AboutUs.module.css';
import { getPartners } from '../../services/api';
import { normalizeList, getFileUrl } from '../../utils/strapi';

export default function OurPartners() {
  const [partners, setPartners] = React.useState([]);

  React.useEffect(() => {
    getPartners().then(raw => {
      const list = normalizeList(raw);
      if (list.length) {
        setPartners(list.map(p => ({
          slug: p.logo?.url ? getFileUrl(p.logo.url) : p.logo,
          label: p.name,
          logoSize: p.logoSize
        })));
      }
    }).catch(() => {});
  }, []);

  return (
    <>
      <Helmet>
        <title>TWIG • Our Partners</title>
        <meta
          name="description"
          content="Discover TWIG’s trusted partners and collaborators."
        />
      </Helmet>

      {/* Banner */}
      <Banner
        title="Our Partners"
        subtitle="We are grateful for the support of our trusted partners."
      />

      {/* Intro Writeup */}
      <section className={styles.partnersIntro}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '1rem', paddingTop: '100px' }}>
            Partnerships that Strengthen TWIG
          </h2>
          <p
            style={{
              textAlign: 'justify',
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: '1.6',
              paddingTop: '50px'
            }}
          >
            At TWIG, we are proud to collaborate with a diverse range of businesses across Tashkent. 
            Each year, our partners join us in creating unique opportunities, offering exclusive 
            benefits and discounts that enhance the TWIG experience. Their support helps us grow 
            and bring even more value to our community. Below, you can explore some of the trusted 
            businesses we’ve had the pleasure of working with.
          </p>
        </div>
      </section>

      {/* Partners Section */}
      <section className={styles.partnersSection}>
        <div className="container" style={{ paddingBottom: '100px' }}>
          <PartnerGrid partners={partners.length ? partners : [
            { slug: 'hyatt-logo', label: 'Hyatt', logoSize: 50 },
            { slug: 'radisson', label: 'Radisson', logoSize: 40 },
            { slug: 'wyndam-removebg-preview', label: 'Wyndham', logoSize: 130 },
            { slug: 'rmada', label: 'Ramada', logoSize: 75 },
            { slug: 'swiss', label: 'swiss', logoSize: 70 },
            { slug: 'output-onlinepngtools', label: 'Partner', logoSize: 85 },
          ]} />
        </div>
      </section>
    </>
  );
}
