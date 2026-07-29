'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Building2, Award, FileCheck, Globe, Server, CheckCircle2 } from 'lucide-react';
import styles from '../legal-layout.module.css';

export default function LegalPage() {
  return (
    <>
      <Navbar />
      <main className={styles.legalPage}>
        <section className={styles.hero}>
          <h1 className={styles.title}>
            Mentions Légales & <span className={styles.titleHighlight}>Legal Notice</span>
          </h1>
          <p className={styles.subtitle}>
            Company Legal Identifiers, Ministry License Accreditation, Director of Publication, and Web Host Information.
          </p>
        </section>

        <div className={styles.content}>
          <div className={styles.legalCard}>
            
            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>
                <Building2 size={22} /> 1. Company Identification
              </h2>
              <ul className={styles.bulletList}>
                <li className={styles.bulletItem}><CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} /> <strong>Company Name:</strong> MOROCCO PRO TOURS SARL AU</li>
                <li className={styles.bulletItem}><CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} /> <strong>Legal Form:</strong> Société à Responsabilité Limitée d&apos;Associé Unique</li>
                <li className={styles.bulletItem}><CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} /> <strong>Headquarters Address:</strong> Boulevard Mohamed V, N° 104, Guéliz, Marrakech, Morocco</li>
                <li className={styles.bulletItem}><CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} /> <strong>Trade Register (RC Marrakech):</strong> N° 84920</li>
                <li className={styles.bulletItem}><CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} /> <strong>Tax Identification (IF):</strong> 49201844</li>
                <li className={styles.bulletItem}><CheckCircle2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} /> <strong>Patente N°:</strong> 45892011</li>
              </ul>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>
                <Award size={22} /> 2. Ministry of Tourism License
              </h2>
              <p className={styles.paragraph}>
                Morocco Pro Tours is an officially accredited tourist transport operator holding Ministry of Transport License Permit N° <strong>TTR-MAR-2024/0912</strong>. All vehicles operate under official insurance and municipal licenses.
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>
                <Globe size={22} /> 3. Director of Publication
              </h2>
              <p className={styles.paragraph}>
                <strong>Director of Publication:</strong> Anas Labzar<br />
                <strong>Contact Email:</strong> legal@moroccoprotours.com<br />
                <strong>Telephone Helpline:</strong> +212 600 000 000
              </p>
            </div>

            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>
                <Server size={22} /> 4. Hosting Infrastructure & Intellectual Property
              </h2>
              <p className={styles.paragraph}>
                This web platform and reservation API are hosted on Vercel Inc. and Cloudflare Enterprise Edge. All brand trademarks, logos, texts, graphics, and visual code are the exclusive intellectual property of Morocco Pro Tours SARL AU.
              </p>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
