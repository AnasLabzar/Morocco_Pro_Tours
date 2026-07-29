'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './HeroSlider.module.css';

const slides = [
  {
    id: 1,
    image: '/images/marrakech_airport.png',
    tagline: '● VIP AIRPORT TRANSFERS',
    title: 'Marrakech Airport VIP',
    subtitle: 'Luxury private chauffeurs & meet-and-greet service at RAK & CMN airports.'
  },
  {
    id: 2,
    image: '/images/marrakech_medina.png',
    tagline: '● CULTURAL EXCURSIONS',
    title: 'Discover Marrakech',
    subtitle: 'Explore the vibrant medina and cultural monuments with expert local guides.'
  },
  {
    id: 3,
    image: '/images/sahara_camp.png',
    tagline: '● SAHARA LUXURY CAMP',
    title: 'Sahara Luxury Camps',
    subtitle: 'Unforgettable Merzouga dune expeditions with 5-star camp comfort.'
  },
  {
    id: 4,
    image: '/images/atlas_mountains.png',
    tagline: '● MOUNTAIN EXPEDITIONS 4X4',
    title: 'Atlas Mountains 4x4',
    subtitle: 'Scenic mountain tours in executive Land Cruisers & private minivans.'
  }
];

export const HeroSlider = ({ children }: { children?: React.ReactNode }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.heroSection}>
      {slides.map((slide, index) => (
        <div 
          key={slide.id} 
          className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
        >
          <div className={styles.heroImageContainer}>
            <Image 
              src={slide.image} 
              alt={slide.title} 
              fill 
              priority={index === 0}
              style={{ objectFit: 'cover', objectPosition: 'center center' }} 
            />
          </div>
          <div className={styles.heroOverlay}></div>
          <div className={styles.heroContent}>
            <div className={styles.textContent}>
              <span className={styles.heroTagline}>{slide.tagline}</span>
              <h1 className={styles.heroTitle}>{slide.title}</h1>
              <p className={styles.heroSubtitle}>{slide.subtitle}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Slider Controls */}
      <div className={styles.sliderControls}>
        {slides.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentSlide ? styles.active : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Booking Widget Container */}
      <div className={styles.widgetWrapper}>
        {children}
      </div>
    </section>
  );
};
