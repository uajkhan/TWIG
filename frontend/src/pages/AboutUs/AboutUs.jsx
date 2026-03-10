import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Banner from '../../components/Banner/Banner';
import InfoCard from '../../components/Shared/InfoCard';
import PageSection from '../../components/Shared/PageSection';
import styles from './AboutUs.module.css';
import { getBoardMembers } from '../../services/api';
import { normalizeList, getFileUrl } from '../../utils/strapi';
import staticBoard from '../../data/board.json';

// Illustration for “Our Story”
import aboutIl from '../../assets/logo.png';

// Fallback Steering Committee photos
import annaImg from '../../assets/members/Anna.jpg';
import ummarahImg from '../../assets/members/Me.jpg';
import beateImg from '../../assets/members/Beate.jpg';
import niveenImg from '../../assets/members/Niveen.jpg';
import ishaniImg from '../../assets/members/board1.jpg';
import sarahImg from '../../assets/members/sheh.jpeg';
import julcitImg from '../../assets/members/Julcit.jpg';

const fallbackImages = {
  'Anna Durmus': annaImg,
  'Ummarah Javed': ummarahImg,
  'Beate Lukavsky': beateImg,
  'Niveen Qanabta': niveenImg,
  'Ishani Kaul Raina': ishaniImg,
  'Sarah Shehryar': sarahImg,
  'Julcit Stolpe': julcitImg,
  'Julcit Stople': julcitImg,
};

function getPhotoSrc(member) {
  if (member.photo?.url) return getFileUrl(member.photo.url);
  return fallbackImages[member.name] || null;
}

export default function AboutUs() {
  const [committee, setCommittee] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getBoardMembers()
      .then((raw) => {
        if (cancelled) return;
        const list = normalizeList(raw);
        setCommittee(list.length ? list : staticBoard);
      })
      .catch(() => {
        if (!cancelled) setCommittee(staticBoard);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  return (
    <>
      <Helmet>
        <title>TWIG • About Us</title>
        <meta
          name="description"
          content="Learn about TWIG’s mission, vision, and community."
        />
      </Helmet>

      {/* 1) Top Banner */}
      <Banner
        title="About TWIG"
        subtitle="Bringing international women living in Uzbekistan together to connect, support, and grow."
      />

      {/* 2) Our Story */}
      <PageSection bgStyle="gray">
        <div className={styles.storyWrapper}>
          <div className={styles.text}>
            <h2>Our Story</h2>
            <p>
              The Tashkent Women's International Group (TWIG) is a welcoming,
              English-speaking community of international women living in
              Uzbekistan. We are dedicated to creating a supportive, inclusive
              space where women from around the world can connect, share
              experiences, and build lasting friendships.
            </p>
            <p>
              At our core, we are a social organization that values cultural
              exchange, mutual respect, and the joy of coming together in a
              spirit of understanding. While TWIG has no religious or political
              affiliations, we believe in the power of community and compassion,
              and we proudly support charitable efforts that benefit local
              causes in Uzbekistan.
            </p>
            <p>
              Our members come from diverse backgrounds and bring with them a
              shared passion for connection, learning, and contributing
              positively to their surroundings. Whether you’re new to Tashkent
              or a long-term resident, TWIG offers a place to feel at home.
            </p>
            <p>
              We host monthly and weekly social gatherings,
              interest-based activities, and occasional service opportunities
              and warmly invite you to join us.
            </p>
            <a href="/membership" className={styles.cta}>
              Join Our Community
            </a>
          </div>
          <div className={styles.imageWrapper}>
            <img
              src={aboutIl}
              alt="Group gathering illustration"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </PageSection>

      {/* 3) Committee Banner */}
      <section className={styles.committeeBanner}>
        <div className="container">
          <h2>Board Members</h2>
          <p>
            TWIG is led by a dedicated group of volunteers who work together
            to ensure the smooth running of our organization and to foster a
            welcoming, inclusive community for international women in Tashkent.
          </p>
          <p>
            Our Board changes annually, bringing fresh energy, ideas, and
            perspectives to the group. We are proud to introduce the TWIG Board
            for the 2025–2026 term, a diverse team committed to building
            connection, community, and support.
          </p>
        </div>
      </section>

      {/* 4) Committee Grid */}
      <PageSection bgStyle="gray">
        {loading ? (
          <p style={{ textAlign: 'center' }}>Loading board…</p>
        ) : (
          <div className={styles.committeeGrid}>
            {committee.map((member) => (
              <InfoCard
                key={member.id || member.name}
                title={member.role}
                body={member.name}
                bio={member.bio}
                icon={getPhotoSrc(member)}
                photoSize={member.photoSize}
                roleFontSize={member.roleFontSize}
                nameFontSize={member.nameFontSize}
                roleColor={member.roleColor}
                className={styles.committeeItemOverrides}
              />
            ))}
          </div>
        )}
      </PageSection>
    </>
  );
}
