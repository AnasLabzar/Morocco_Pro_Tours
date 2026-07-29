'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Phone, Mail, MapPin, Send, CheckCircle2, ChevronRight } from 'lucide-react';
import styles from './Footer.module.css';

const VisaLogo = () => (
  <svg width="46" height="28" viewBox="0 0 46 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.payBadgeSvg}>
    <rect width="46" height="28" rx="6" fill="#1434CB"/>
    {/* Yellow Gold Accent Wing */}
    <polygon points="5,7.5 8,7.5 5.5,14" fill="#FAA61A"/>
    {/* Ultra-Crisp VISA Typography */}
    <text x="7.5" y="19" fill="#FFFFFF" fontSize="13.5" fontWeight="900" fontStyle="italic" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="0.5">VISA</text>
  </svg>
);

const MastercardLogo = () => (
  <svg width="44" height="28" viewBox="0 0 44 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.payBadgeSvg}>
    <rect width="44" height="28" rx="5" fill="#141414" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
    <circle cx="17" cy="14" r="7.5" fill="#EB001B"/>
    <circle cx="27" cy="14" r="7.5" fill="#F79E1B" fillOpacity="0.92"/>
    <path d="M22 8.3C20.2 9.5 19 11.6 19 14C19 16.4 20.2 18.5 22 19.7C23.8 18.5 25 16.4 25 14C25 11.6 23.8 9.5 22 8.3Z" fill="#FF5F00"/>
  </svg>
);

const ApplePayLogo = () => (
  <svg width="48" height="28" viewBox="0 0 48 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.payBadgeSvg}>
    <rect width="48" height="28" rx="5" fill="#000000" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
    <path d="M14.5 12.6C14.5 11.2 15.6 10.5 15.7 10.4C15 9.4 13.9 9.3 13.6 9.3C12.7 9.2 11.8 9.8 11.4 9.8C10.9 9.8 10.2 9.2 9.5 9.3C8.6 9.3 7.7 9.8 7.2 10.7C6.2 12.4 6.9 14.9 7.8 16.2C8.3 16.9 8.8 17.6 9.5 17.6C10.2 17.5 10.5 17.1 11.3 17.1C12.1 17.1 12.3 17.6 13 17.6C13.7 17.6 14.2 16.9 14.6 16.3C15.1 15.5 15.3 14.8 15.4 14.7C15.3 14.7 14.5 14.2 14.5 12.6Z" fill="#FFFFFF"/>
    <path d="M13 8.1C13.4 7.6 13.6 7 13.5 6.4C13 6.4 12.4 6.7 12 7.2C11.6 7.6 11.3 8.2 11.4 8.8C12 8.9 12.6 8.5 13 8.1Z" fill="#FFFFFF"/>
    <text x="18.5" y="18.2" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="-apple-system, BlinkMacSystemFont, sans-serif">Pay</text>
  </svg>
);

export const Footer: React.FC = () => {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className={styles.footer}>
      {/* SUBTLE MOROCCAN ZELLIGE GEOMETRIC OVERLAY */}
      <div className={styles.patternOverlay}></div>

      <div className={styles.footerContainer}>
        
        {/* TOP NEWSLETTER BAR */}
        <div className={styles.newsletterBar}>
          <div className={styles.nlText}>
            <h3 className={styles.nlTitle}>Join the VIP Morocco Travel Club</h3>
            <p className={styles.nlSub}>Receive exclusive private transfer tariffs, seasonal excursion offers, and flight tips.</p>
          </div>

          {subscribed ? (
            <div style={{ color: '#25D366', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={20} /> Thank you! You are subscribed to VIP travel updates.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className={styles.nlForm}>
              <input 
                type="email" 
                className={styles.nlInput} 
                placeholder="Enter your email address..." 
                required 
              />
              <button type="submit" className={styles.nlBtn}>
                Subscribe <Send size={14} style={{ marginLeft: 4, display: 'inline' }} />
              </button>
            </form>
          )}
        </div>

        {/* 4-COLUMN LINKS GRID */}
        <div className={styles.grid}>
          
          {/* COLUMN 1: BRAND & ACCREDITATION */}
          <div className={styles.brandSection}>
            <div className={styles.logo}>
              <ShieldCheck size={24} style={{ color: 'var(--primary)' }} />
              Morocco Pro Tours
            </div>
            <p className={styles.brandDesc}>
              Morocco&apos;s premier VIP transport & private excursion operator. 100% licensed luxury fleet, guaranteed punctuality, and live flight radar tracking.
            </p>
            <div className={styles.accreditationBadge}>
              ✓ Ministry Transport License: N° TTR-MAR-2024/0912<br />
              ✓ Registered Tax Entity: RC 84920 Marrakech
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)', marginTop: '0.5rem' }}>
              <div><Phone size={14} style={{ color: 'var(--primary)', marginRight: 6, display: 'inline' }} /> 24/7 Helpline: +212 600 000 000</div>
              <div><Mail size={14} style={{ color: 'var(--primary)', marginRight: 6, display: 'inline' }} /> contact@moroccoprotours.com</div>
              <div><MapPin size={14} style={{ color: 'var(--primary)', marginRight: 6, display: 'inline' }} /> Bd Mohamed V, Gueliz, Marrakech</div>
            </div>
          </div>

          {/* COLUMN 2: AIRPORT TRANSFERS */}
          <div>
            <h4 className={styles.colTitle}>Airport Transfers</h4>
            <ul className={styles.linksList}>
              <li><Link href="/booking?service=arrivee-depart"><ChevronRight size={14} /> Marrakech Menara (RAK)</Link></li>
              <li><Link href="/booking?service=casa-aeroport"><ChevronRight size={14} /> Casablanca Mohammed V (CMN)</Link></li>
              <li><Link href="/booking?service=agadir"><ChevronRight size={14} /> Agadir Al Massira (AGA)</Link></li>
              <li><Link href="/booking?service=fes"><ChevronRight size={14} /> Fes Saïss (FEZ)</Link></li>
              <li><Link href="/booking?service=rabat"><ChevronRight size={14} /> Rabat-Salé Airport (RBA)</Link></li>
              <li><Link href="/booking?service=tanger"><ChevronRight size={14} /> Tangier Ibn Battouta (TNG)</Link></li>
            </ul>
          </div>

          {/* COLUMN 3: EXCURSIONS & FLEET */}
          <div>
            <h4 className={styles.colTitle}>Excursions & Fleet</h4>
            <ul className={styles.linksList}>
              <li><Link href="/services"><ChevronRight size={14} /> Merzouga 3-Day Sahara Tour</Link></li>
              <li><Link href="/services"><ChevronRight size={14} /> Ourika Valley Waterfalls</Link></li>
              <li><Link href="/services"><ChevronRight size={14} /> Ouzoud Cascades Day Trip</Link></li>
              <li><Link href="/services"><ChevronRight size={14} /> Essaouira Coastal Excursion</Link></li>
              <li><Link href="/fleet"><ChevronRight size={14} /> Mercedes-Benz V-Class Minivan</Link></li>
              <li><Link href="/fleet"><ChevronRight size={14} /> Toyota Land Cruiser 4x4 Fleet</Link></li>
            </ul>
          </div>

          {/* COLUMN 4: COMPANY & LEGAL */}
          <div>
            <h4 className={styles.colTitle}>Company & Legal</h4>
            <ul className={styles.linksList}>
              <li><Link href="/about"><ChevronRight size={14} /> About Us & Standards</Link></li>
              <li><Link href="/faq"><ChevronRight size={14} /> Frequently Asked Questions</Link></li>
              <li><Link href="/contact"><ChevronRight size={14} /> Contact & 24/7 Dispatch</Link></li>
              <li><Link href="/privacy"><ChevronRight size={14} /> Privacy Policy (GDPR)</Link></li>
              <li><Link href="/terms"><ChevronRight size={14} /> Terms & Conditions</Link></li>
              <li><Link href="/legal"><ChevronRight size={14} /> Mentions Légales</Link></li>
            </ul>
          </div>

        </div>

      </div>

      {/* BOTTOM BAR WITH STANDALONE CRISP BRAND CARDS */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomContainer}>
          <div className={styles.copyText}>
            &copy; {new Date().getFullYear()} MOROCCO PRO TOURS SARL AU (RC 84920 Marrakech). All rights reserved. Directed by Anas Labzar.
          </div>

          <div className={styles.paymentsRow}>
            <VisaLogo />
            <MastercardLogo />
            <ApplePayLogo />
          </div>
        </div>
      </div>
    </footer>
  );
};
