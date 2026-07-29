'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ShieldCheck, Lock, Eye, Database, FileText, CheckCircle2 } from 'lucide-react';
import styles from '../legal-layout.module.css';

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className={styles.legalPage}>
        <section className={styles.hero}>
          <h1 className={styles.title}>
            Privacy Policy & <span className={styles.titleHighlight}>Data Protection</span>
          </h1>
          <p className={styles.subtitle}>
            Your privacy and passenger data security are strictly protected under Moroccan CNDP Law N° 09-08 and International GDPR Standards.
          </p>
        </section>

        <div className={styles.content}>
          <div className={styles.legalCard}>
            
            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>
                <ShieldCheck size={22} /> 1. Data Collection & Usage
              </h2>
              <p className={styles.paragraph}>
                Morocco Pro Tours collects personal information solely required for fulfilling your VIP transport reservations, flight delay tracking, and safety compliance:
              </p>
              <ul className={styles.bulletList}>
                <li className={styles.bulletItem}><CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} /> Full name and contact telephone / WhatsApp number.</li>
                <li className={styles.bulletItem}><CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} /> Airline flight number and estimated arrival time for live flight radar monitoring.</li>
                <li className={styles.bulletItem}><CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} /> Pick-up and drop-off addresses (including hotel or Medina Riad names).</li>
              </ul>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>
                <Lock size={22} /> 2. Flight Tracking & Live Telemetry
              </h2>
              <p className={styles.paragraph}>
                Flight details provided during booking are processed through real-time aviation APIs. This enables our dispatch desk to automatically adjust driver pick-up times in the event of flight delays or early arrivals at zero additional cost to you.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>
                <Database size={22} /> 3. Data Confidentiality & Non-Disclosure
              </h2>
              <p className={styles.paragraph}>
                We do NOT sell, rent, or trade your personal data to third parties. Information is disclosed strictly to your assigned driver and emergency dispatch coordinators.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>
                <Eye size={22} /> 4. Your Rights & Data Removal
              </h2>
              <p className={styles.paragraph}>
                Pursuant to CNDP regulations, you have the right to inspect, modify, or request complete deletion of your personal data at any time by contacting our DPO at <strong>privacy@moroccoprotours.com</strong>.
              </p>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
