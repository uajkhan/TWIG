import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Zoom } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/zoom';
import styles from './GallerySwiper.module.css';

export default function GallerySwiper({ images, title }) {
  if (!images || !images.length) return null;

  return (
    <>
      {title && <h2 className={styles.galleryTitle}>{title}</h2>}
      <Swiper
        spaceBetween={20}
        slidesPerView="auto"
        centeredSlides={false}
        watchSlidesProgress={true}
        zoom={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        modules={[Autoplay, Zoom]}
        className={styles.swiperGallery}
      >
        {images.map((img, idx) => (
          <SwiperSlide key={idx} className={styles.plainSlide}>
            <div className="swiper-zoom-container">
              <img src={img} alt={`${title || 'Gallery image'} ${idx + 1}`} loading="lazy" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
