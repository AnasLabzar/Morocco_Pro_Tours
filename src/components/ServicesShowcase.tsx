'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Plane, Compass, Car, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import styles from './ServicesShowcase.module.css';

export const ServicesShowcase: React.FC = () => {
  const router = useRouter();

  return (
    <section className={`s4-container ${styles.servicesSection}`}>
      <div className="container">
        
        {/* HEADER */}
        <div className={styles.header}>
          <div className={styles.badge}>
            <Sparkles size={14} /> VIP Chauffeur & Excursion Offerings
          </div>
          <h2 className={styles.title}>
            Our Premium <span className={styles.titleHighlight}>Services</span>
          </h2>
          <p className={styles.subtitle}>
            Reliable, Punctual, and Tailored Luxury Private Transport Across Morocco.
          </p>
        </div>

        {/* 3 ANIMATED HIGH-CONTRAST SERVICE CARDS */}
        <div className={styles.grid}>
          
          {/* CARD 1: AIRPORT TRANSFERS */}
          <div className={styles.card}>
            <div>
              <div className={styles.iconBox}>
                <Plane size={32} className={styles.planeFloat} />
              </div>

              <h3 className={styles.cardTitle}>Airport Transfers (RAK & CMN)</h3>
              <p className={styles.cardDesc}>
                Punctual VIP pick-ups and drop-offs to all major Moroccan airports with flight tracking and personal meet-and-greet at arrivals.
              </p>

              <div className={styles.chipsList}>
                <div className={styles.chipItem}>
                  <CheckCircle2 size={16} className={styles.chipIcon} /> Live Radar Flight Tracking Included
                </div>
                <div className={styles.chipItem}>
                  <CheckCircle2 size={16} className={styles.chipIcon} /> 60-Min Free Arrival Waiting Time
                </div>
                <div className={styles.chipItem}>
                  <CheckCircle2 size={16} className={styles.chipIcon} /> Direct Door-to-Door Riad Escort
                </div>
              </div>
            </div>

            <button 
              className={styles.actionBtn}
              onClick={() => router.push('/booking?service=arrivee-depart')}
            >
              Book Airport Transfer <ArrowRight size={16} />
            </button>
          </div>

          {/* CARD 2: DESERT & MOUNTAIN EXCURSIONS */}
          <div className={styles.card}>
            <div>
              <div className={styles.iconBox}>
                <Compass size={32} className={styles.rotateSvg} />
              </div>

              <h3 className={styles.cardTitle}>Desert & Mountain Excursions</h3>
              <p className={styles.cardDesc}>
                Unforgettable private journeys to Merzouga Sahara dunes, Ourika Valley, Ouzoud Waterfalls, and High Atlas mountain passes.
              </p>

              <div className={styles.chipsList}>
                <div className={styles.chipItem}>
                  <CheckCircle2 size={16} className={styles.chipIcon} /> Merzouga 3-Day Luxury Desert Camp
                </div>
                <div className={styles.chipItem}>
                  <CheckCircle2 size={16} className={styles.chipIcon} /> High Atlas & Kasbah Aït Benhaddou
                </div>
                <div className={styles.chipItem}>
                  <CheckCircle2 size={16} className={styles.chipIcon} /> Land Cruiser 4x4 & VIP Minivans
                </div>
              </div>
            </div>

            <button 
              className={styles.actionBtn}
              onClick={() => router.push('/services')}
            >
              Explore All Excursions <ArrowRight size={16} />
            </button>
          </div>

          {/* CARD 3: INTERCITY VIP CHAUFFEUR */}
          <div className={styles.card}>
            <div>
              <div className={styles.iconBox}>
                <Car size={32} className={styles.carDrive} />
              </div>

              <h3 className={styles.cardTitle}>Intercity VIP Travel</h3>
              <p className={styles.cardDesc}>
                Smooth, climate-controlled luxury rides connecting Marrakech, Casablanca, Agadir, Rabat, Fes, and Tanger.
              </p>

              <div className={styles.chipsList}>
                <div className={styles.chipItem}>
                  <CheckCircle2 size={16} className={styles.chipIcon} /> Marrakech ↔ Casa / Agadir / Fes
                </div>
                <div className={styles.chipItem}>
                  <CheckCircle2 size={16} className={styles.chipIcon} /> Bilingual Suit Chauffeur Service
                </div>
                <div className={styles.chipItem}>
                  <CheckCircle2 size={16} className={styles.chipIcon} /> High-Speed Vehicle Wi-Fi & Water
                </div>
              </div>
            </div>

            <button 
              className={styles.actionBtn}
              onClick={() => router.push('/booking?service=casa-aeroport')}
            >
              Reserve Intercity Transport <ArrowRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
