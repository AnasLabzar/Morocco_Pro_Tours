'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FileText, Clock, CreditCard, ShieldAlert, CheckCircle2 } from 'lucide-react';
import styles from '../legal-layout.module.css';

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className={styles.legalPage}>
        <section className={styles.hero}>
          <h1 className={styles.title}>
            Terms & <span className={styles.titleHighlight}>Conditions of Service</span>
          </h1>
          <p className={styles.subtitle}>
            Official Transport Agreement, Cancellation Rights, Luggage Liability, and Passenger Rules.
          </p>
        </section>

        <div className={styles.content}>
          <div className={styles.legalCard}>
            
            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>
                <Clock size={22} /> 1. Booking & Free Cancellation Policy
              </h2>
              <p className={styles.paragraph}>
                All private airport transfers and excursions booked through Morocco Pro Tours are eligible for <strong>100% Free Cancellation</strong> up to 24 hours prior to the scheduled pick-up time.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>
                <CreditCard size={22} /> 2. Guaranteed Tariffs & Payment Methods
              </h2>
              <ul className={styles.bulletList}>
                <li className={styles.bulletItem}><CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} /> Rates quoted on our platform are fixed and final in Moroccan Dirhams (DHS).</li>
                <li className={styles.bulletItem}><CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} /> Payment may be settled directly with your driver in cash (DHS, EUR, USD) or via credit card terminal upon arrival.</li>
                <li className={styles.bulletItem}><CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} /> Zero hidden fuel surcharges, toll fees, or airport parking fees.</li>
              </ul>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>
                <ShieldAlert size={22} /> 3. Luggage Capacity & Vehicle Allowance
              </h2>
              <p className={styles.paragraph}>
                Each passenger is entitled to one standard suitcase and one piece of hand luggage. For oversized luggage, golf bags, or groups larger than 4 passengers, clients must select the <strong>Mercedes V-Class Minivan</strong> option during booking.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>
                <FileText size={22} /> 4. Passenger Safety & Conduct
              </h2>
              <p className={styles.paragraph}>
                In accordance with Moroccan Transport Ministry regulations, seatbelts must be worn at all times. Smoking, vaping, and alcohol consumption are strictly prohibited inside all fleet vehicles.
              </p>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
