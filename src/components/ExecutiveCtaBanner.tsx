'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Plane, CreditCard, MessageSquare, ArrowRight } from 'lucide-react';
import styles from './ExecutiveCtaBanner.module.css';

export const ExecutiveCtaBanner: React.FC = () => {
  const router = useRouter();
  const [selectedService, setSelectedService] = useState('arrivee-depart');
  const [paxCount, setPaxCount] = useState('4');

  const handleQuickReserve = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/booking?service=${selectedService}&pax=${paxCount}`);
  };

  return (
    <section className={`s5-container ${styles.ctaSection}`}>
      <div className={styles.ctaOverlay}></div>
      <div className={`container ${styles.contentContainer}`}>
        
        {/* LEFT COLUMN: BRAND PROMISE & LIVE STATUS */}
        <div className={styles.leftCol}>
          <div className={styles.liveBadge}>
            <span className={styles.greenDot}></span> Live Dispatch Active • 4 VIP Minivans Available in Marrakech
          </div>

          <h2 className={styles.title}>
            Ready for Your <span className={styles.titleHighlight}>Executive Journey?</span>
          </h2>

          <p className={styles.desc}>
            Reserve your VIP airport transfer or luxury excursion today. Instant confirmation, live flight radar tracking, and 100% transparent fixed pricing in DHS.
          </p>

          <div className={styles.guaranteesGrid}>
            <div className={styles.guaranteeCard}>
              <Plane size={22} className={styles.gIcon} />
              <span className={styles.gText}>60-Min Free Airport Wait</span>
            </div>

            <div className={styles.guaranteeCard}>
              <ShieldCheck size={22} className={styles.gIcon} />
              <span className={styles.gText}>100% Fixed Tariff Guarantee</span>
            </div>

            <div className={styles.guaranteeCard}>
              <CreditCard size={22} className={styles.gIcon} />
              <span className={styles.gText}>Pay Cash or Card at Destination</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE QUICK RESERVATION GLASS CARD */}
        <div className={styles.glassCard}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Quick VIP Reservation</h3>
            <p className={styles.cardSub}>Select your route and check instant pricing</p>
          </div>

          <form onSubmit={handleQuickReserve} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Service Type / Route</label>
              <select 
                className={styles.select}
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
              >
                <option value="arrivee-depart">Marrakech Airport (RAK) ↔ City Riad / Hotel</option>
                <option value="casa-aeroport">Casablanca Airport (CMN) ↔ Marrakech Transfer</option>
                <option value="ourika">Ourika Valley Day Excursion</option>
                <option value="ouzoud">Ouzoud Waterfalls Day Excursion</option>
                <option value="essaouira">Essaouira Coastal Day Trip</option>
                <option value="merzouga">3-Day Sahara Desert Expedition (Merzouga)</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Number of Passengers</label>
              <select 
                className={styles.select}
                value={paxCount}
                onChange={(e) => setPaxCount(e.target.value)}
              >
                <option value="1">1 to 4 Passengers (Executive Sedan included)</option>
                <option value="5">5 to 8 Passengers (Mercedes VIP Minivan)</option>
                <option value="9">9+ Passengers (Multiple VIP Vehicles)</option>
              </select>
            </div>

            <button type="submit" className={styles.primaryBtn}>
              Check Availability & Reserve <ArrowRight size={18} />
            </button>

            <button 
              type="button" 
              className={styles.whatsappBtn}
              onClick={() => window.open('https://wa.me/212600000000', '_blank')}
            >
              <MessageSquare size={18} /> Contact 24/7 Dispatcher on WhatsApp
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};
