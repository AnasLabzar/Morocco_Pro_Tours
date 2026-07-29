'use client';

import React from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ShieldCheck, Award, Users, Clock, CheckCircle2 } from 'lucide-react';
import styles from './page.module.css';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className={styles.aboutPage}>
        <section className={styles.hero}>
          <h1 className={styles.title}>
            Redefining Luxury Transport in <span className={styles.titleHighlight}>Morocco</span>
          </h1>
          <p className={styles.subtitle}>
            Over 15 Years of Excellence in VIP Airport Transfers, Private Chauffeur Services, and Custom Excursions.
          </p>
        </section>

        {/* KEY STATS COUNTERS */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statNum}>15+</div>
            <div className={styles.statLabel}>Years Operating Excellence</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNum}>50,000+</div>
            <div className={styles.statLabel}>VIP Transfers Completed</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNum}>99.8%</div>
            <div className={styles.statLabel}>On-Time Punctuality Rate</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNum}>100%</div>
            <div className={styles.statLabel}>Licensed & Insured Fleet</div>
          </div>
        </div>

        {/* STORY & MISSION SECTION */}
        <section className={styles.storySection}>
          <div className={styles.storyImgWrapper}>
            <Image src="/images/marrakech_airport.png" alt="Morocco Pro Tours Fleet" fill style={{ objectFit: 'cover' }} />
          </div>

          <div className={styles.storyContent}>
            <span className={styles.badge}>▪ Our Heritage & Commitment</span>
            <h2 className={styles.heading}>Uncompromising Standards for Discerning Travelers</h2>
            <p className={styles.paragraph}>
              Founded in Marrakech, <strong>Morocco Pro Tours</strong> was established with a singular mission: to eliminate the uncertainty, haggling, and discomfort often associated with tourist transport.
            </p>
            <p className={styles.paragraph}>
              Every vehicle in our fleet is fully licensed by the Ministry of Tourism, equipped with tri-zone climate control, leather interiors, and high-speed Wi-Fi. Our drivers undergo rigorous background checks, defensive driving certifications, and speak fluent English, French, and Arabic.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--primary)', fontWeight: 600 }}>
                <CheckCircle2 size={18} /> Guaranteed Flight Delay Tracking (No extra wait charges)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--primary)', fontWeight: 600 }}>
                <CheckCircle2 size={18} /> Transparent Fixed Tariffs in DHS with No Hidden Fees
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--primary)', fontWeight: 600 }}>
                <CheckCircle2 size={18} /> 24/7 Dedicated Dispatch Support via Phone & WhatsApp
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
