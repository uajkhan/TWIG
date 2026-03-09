import React from 'react';
import { Helmet } from 'react-helmet';
import Banner from '../../components/Banner/Banner';
import GallerySwiper from '../../components/Shared/GallerySwiper';
import PageSection from '../../components/Shared/PageSection';
import styles from './AboutUs.module.css';

import charity1 from '../../assets/charity/arts.jpg';
import charity2 from '../../assets/charity/arts5.jpeg';
import charity3 from '../../assets/charity/arts4.jpeg';
import charity4 from '../../assets/charity/arts3.jpeg';
import charity5 from '../../assets/charity/arts2.jpeg';
import charity6 from '../../assets/charity/arts1.jpeg';

export default function CharityAndVolunteering() {
  const images = [charity1, charity2, charity3, charity4, charity5, charity6];

  return (
    <>
      <Helmet>
        <title>TWIG • Charity and Volunteering</title>
        <meta
          name="description"
          content="Learn how TWIG members support local causes through thoughtful charity and volunteering."
        />
      </Helmet>

      <Banner
        title="Charity and Volunteering"
        subtitle="Giving back to the community that welcomes us."
      />

      <PageSection bgStyle="gray">
        <div className={styles.storyWrapper}>
          <div className={styles.text}>
            <h2>Our Approach</h2>
            <p>
              While TWIG is primarily a social organization, we also believe in giving back to the community that
              welcomes us. Through charity and volunteering, our members have the opportunity to make a meaningful
              impact in the lives of others across Uzbekistan.
            </p>

            <p>
              Charitable activities at TWIG are guided by the Board and focus on supporting local causes in need. We aim
              to contribute thoughtfully and respectfully, always with a spirit of compassion and community
              collaboration.
            </p>

            <h2>How We Give Back</h2>
            <p>
              Our funds are used to assist schools, shelters, women’s programs, and other causes chosen by the Board, with full transparency and care. In April 2024, TWIG extended assistance to Oydin Nur Women’s Shelter in Bukhara. Founded in 1999, Regional Center for Social Protection of the Family “Oydin Nur” offers long term shelter to female victims of gender-based violence, as well as legal and medical services and resources for personal development. The center organizes seminars and trainings concerning issues of women in the country. We were pleased to make a donation of 50.000.000 som to help offset shelter’s costs for medications, medical care for the shelter patients, daily necessities, baby formula, security equipment upgrade and more. For more information on Oydin Nur shelter, <a href="https://www.instagram.com/oydin_nur?igsh=NXVicWJiamZrcnZs" style={{ color: "#3364d6ff" }}>please visit</a>.
            </p>

            <h2>Get Involved</h2>
            <p>
              Members are welcome to suggest causes or volunteer their time to support TWIG’s charitable efforts.
              Whether it’s sharing a skill, helping organize an initiative, or recommending a project, your involvement
              is always valued.
            </p>

            <a href="/contact-us" className={styles.cta}>
              Contact Us
            </a>
          </div>

          <div className={styles.imageWrapper}>
            <img src={charity1} alt="Charity Activity" loading="lazy" />
          </div>
        </div>
      </PageSection>

      {/* Auto-sliding full-size image gallery */}
      <PageSection bgStyle="white" className={styles.committeeSectionOverrides}>
        <GallerySwiper images={images} title="Charity Photo Gallery" />
      </PageSection>
    </>
  );
}
