'use client';

import React from 'react';
import { ShieldCheck, Plane, CreditCard, UserCheck, Sparkles } from 'lucide-react';
import styles from './WhyChooseUsBento.module.css';

export const WhyChooseUsBento: React.FC = () => {
  return (
    <section className={`wcu-section ${styles.wcuSection}`}>
      <div className="container">
        
        {/* HEADER */}
        <div className={styles.header}>
          <div className={styles.badge}>
            <Sparkles size={14} /> Uncompromising VIP Standards
          </div>
          <h2 className={styles.title}>
            Why Choose <span className={styles.titleHighlight}>Morocco Pro Tours</span>
          </h2>
          <p className={styles.subtitle}>
            Setting the Gold Standard in Luxury Private Transfers, Flight Tracking, and Guaranteed Pricing across Morocco.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className={styles.bentoGrid}>
          
          {/* FEATURED BENTO 1: LICENSED & INSURED (Span 2) */}
          <div className={`${styles.bentoCard} ${styles.span2}`}>
            <div>
              <div className={styles.cardTop}>
                <div className={styles.iconWrapper}>
                  <ShieldCheck size={28} />
                </div>
                <span className={styles.cardNumber}>01</span>
              </div>

              <h3 className={styles.cardTitle}>100% Ministry Licensed & Insured Fleet</h3>
              <p className={styles.cardDesc}>
                Unlike unauthorized transport, every vehicle in our executive fleet operates under official Ministry of Tourism licensing. Your journey is backed by full passenger liability insurance, guaranteed mechanical inspections, and 24/7 route telemetry.
              </p>

              <div className={styles.chipsRow}>
                <span className={styles.chip}>✓ Official Tourism Ministry License</span>
                <span className={styles.chip}>✓ Comprehensive Passenger Insurance</span>
                <span className={styles.chip}>✓ Daily Sanitation & Inspection</span>
              </div>
            </div>
          </div>

          {/* BENTO 2: LIVE FLIGHT TRACKING */}
          <div className={styles.bentoCard}>
            <div>
              <div className={styles.cardTop}>
                <div className={styles.iconWrapper}>
                  <Plane size={28} />
                </div>
                <div className={styles.livePulse}>
                  <span className={styles.dot}></span> Live Flight Radar
                </div>
              </div>

              <h3 className={styles.cardTitle}>Live Radar Flight Tracking</h3>
              <p className={styles.cardDesc}>
                Delayed or early flight? Our dispatch system syncs directly with airport radar. Your driver automatically adjusts pick-up times with 60 minutes free wait time included.
              </p>
            </div>
          </div>

          {/* BENTO 3: TRANSPARENT FIXED PRICING */}
          <div className={styles.bentoCard}>
            <div>
              <div className={styles.cardTop}>
                <div className={styles.iconWrapper}>
                  <CreditCard size={28} />
                </div>
                <span className={styles.cardNumber}>03</span>
              </div>

              <h3 className={styles.cardTitle}>Guaranteed Fixed Tariffs in DHS</h3>
              <p className={styles.cardDesc}>
                Zero tourist surcharges, zero airport parking fees, and zero hidden costs. The exact tariff you see is guaranteed—pay cash or card upon arrival.
              </p>
            </div>
          </div>

          {/* BENTO 4: BILINGUAL CHAUFFEURS */}
          <div className={styles.bentoCard}>
            <div>
              <div className={styles.cardTop}>
                <div className={styles.iconWrapper}>
                  <UserCheck size={28} />
                </div>
                <span className={styles.cardNumber}>04</span>
              </div>

              <h3 className={styles.cardTitle}>Bilingual Executive Chauffeurs</h3>
              <p className={styles.cardDesc}>
                Suit-attire professional drivers fluent in English, French, and Arabic. Background-checked with expert navigation across Medina riads and mountain passes.
              </p>
            </div>
          </div>

          {/* FEATURED BENTO 5: CABIN LUXURY (Span 2) */}
          <div className={`${styles.bentoCard} ${styles.span2}`}>
            <div>
              <div className={styles.cardTop}>
                <div className={styles.iconWrapper}>
                  <Sparkles size={28} />
                </div>
                <span className={styles.cardNumber}>05</span>
              </div>

              <h3 className={styles.cardTitle}>Supreme Mercedes-Benz Cabin Comfort</h3>
              <p className={styles.cardDesc}>
                Travel in ultra-clean, air-conditioned Mercedes V-Class minivans, E-Class sedans, or Land Cruiser 4x4s. Every ride includes high-speed Wi-Fi, chilled mineral water, and child safety seats upon request.
              </p>

              <div className={styles.chipsRow}>
                <span className={styles.chip}>✓ High-Speed Vehicle Wi-Fi</span>
                <span className={styles.chip}>✓ Chilled Bottled Water</span>
                <span className={styles.chip}>✓ Child & Baby Safety Seats</span>
                <span className={styles.chip}>✓ USB Fast Charging</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
