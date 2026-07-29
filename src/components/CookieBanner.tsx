'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldCheck, Cookie } from 'lucide-react';
import styles from './CookieBanner.module.css';

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('mpt_cookie_consent');
    if (!consent) {
      // Delay slightly for smooth page load
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('mpt_cookie_consent', 'accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('mpt_cookie_consent', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className={styles.cookieWrapper}>
      <div className={styles.cookieBox}>
        <div className={styles.cookieHeader}>
          <Cookie size={20} className={styles.cookieIcon} />
          <span>Privacy & Cookie Preferences</span>
        </div>

        <p className={styles.cookieText}>
          We use essential cookies and live radar telemetry to process your airport transfer reservations and ensure on-time flight pick-ups. Learn more in our <Link href="/privacy">Privacy Policy</Link>.
        </p>

        <div className={styles.btnRow}>
          <button className={styles.acceptBtn} onClick={handleAccept}>
            Accept All Cookies
          </button>
          <button className={styles.declineBtn} onClick={handleDecline}>
            Essential Only
          </button>
        </div>
      </div>
    </div>
  );
};
