import React from 'react';
import { Helmet } from 'react-helmet';
import Banner from '../../components/Banner/Banner';
import GallerySwiper from '../../components/Shared/GallerySwiper';
import PageSection from '../../components/Shared/PageSection';
import styles from './AboutUs.module.css';

import club1 from '../../assets/arts.jpg';
import club2 from '../../assets/arts1.jpg';
import club3 from '../../assets/arts2.jpg';
import club4 from '../../assets/arts3.jpg';
import club5 from '../../assets/arts4.jpg';
import club6 from '../../assets/arts5.jpg';
import club7 from '../../assets/arts6.jpg';
import club8 from '../../assets/arts7.jpg';
import club9 from '../../assets/arts8.jpg';
import club10 from '../../assets/arts9.jpg';
import club11 from '../../assets/arts10.jpg';

export default function ClubsAndActivities() {
  const images = [club1, club2, club3, club4, club5, club6, club7, club8, club9, club10, club11];

  return (
    <>
      <Helmet>
        <title>TWIG • Clubs and Activities</title>
        <meta
          name="description"
          content="Explore TWIG's vibrant community clubs including art, culture, and professional groups."
        />
      </Helmet>

      <Banner
        title="TWIG Clubs"
        subtitle="Connect through shared interests, creativity, and culture."
      />

      <PageSection bgStyle="gray">
        <div className={styles.storyWrapper}>
          <div className={styles.text}>
            <h2>Explore Our Clubs</h2>
            <p>
              TWIG offers a range of engaging clubs designed to bring members together through shared interests,
              creativity, learning, and community. Whether you're passionate about art, culture, food, fashion, or
              professional development, our clubs provide the perfect opportunity to connect, explore, and enjoy.
            </p>
            <p>
              Clubs meet weekly or monthly, depending on the format, and are open to all TWIG members. Join as many as
              you like, there’s something for everyone!
            </p>

            <ol>
              <li>Art Club</li>
              <li>Book Club</li>
              <li>Bowling Club</li>
              <li>Bunco Club</li>
              <li>Crochet Club</li>
              <li>Drawing and Painting Club</li>
              <li>Fashion Club</li>
              <li>International Cuisine Club</li>
              <li>Pilates Club</li>
              <li>Russian/Uzbek Language Club</li>
              <li>TWIG After Hours Club</li>
              <li>Uzbek Culture Club</li>
              <li>Wellbeing and Career Club</li>
              <li>Women Entrepreneurs Club</li>
            </ol>
            <p>Other clubs may be added based on interest, join us or start your own!</p>
          </div>

          <div className={styles.imageWrapper}>
            <img src={club1} alt="TWIG Club Activity" loading="lazy" />
          </div>
        </div>
      </PageSection>

      {/* Auto-sliding lightbox gallery */}
      <PageSection bgStyle="white" className={styles.committeeSectionOverrides}>
        <GallerySwiper images={images} title="Club Photo Gallery" />
      </PageSection>
    </>
  );
}
