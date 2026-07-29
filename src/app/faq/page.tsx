'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import styles from './page.module.css';

interface FAQItem {
  q: string;
  a: string;
}

const faqList: FAQItem[] = [
  {
    q: 'What happens if my flight is delayed?',
    a: 'We monitor all incoming flights in real-time using live flight radar tracking. If your flight is delayed or arrives early, your private driver will automatically adjust their arrival time at no additional charge. We also include 60 minutes of complimentary wait time after your plane lands.'
  },
  {
    q: 'Where will I meet my driver at Marrakech Menara (RAK) or Casablanca (CMN) Airport?',
    a: 'Your driver will meet you directly in the arrivals hall right after customs and luggage collection. They will hold a personalized name board with your name. You will also receive your driver’s direct phone number and WhatsApp contact 2 hours before arrival.'
  },
  {
    q: 'How do payments work? Can I pay cash to the driver?',
    a: 'Yes! We offer 100% transparent pricing. You can pay your driver upon arrival at your destination in cash (Moroccan Dirham DHS, Euros €, or US Dollars $) or via credit card.'
  },
  {
    q: 'Can I request a custom pick-up or drop-off at a Medina Riad?',
    a: 'Absolutely. Many Riads in Marrakech Medina are located in pedestrian zones. If your Riad is inside a narrow alley, our driver will escort you to the nearest accessible gate and coordinate with your Riad staff to assist with your luggage.'
  },
  {
    q: 'Are child safety seats provided for toddlers and babies?',
    a: 'Yes, we provide certified rear-facing baby seats and toddler booster seats upon request during booking for a nominal fee of 50 DHS.'
  },
  {
    q: 'What is your cancellation policy?',
    a: 'We offer 100% free cancellation on all airport transfers and day excursions up to 24 hours before your scheduled pick-up time.'
  },
  {
    q: 'What types of vehicles are used for group transfers?',
    a: 'For groups of 1 to 4 passengers, we use luxury Mercedes-Benz executive sedans. For groups of 5 to 8 passengers, we assign spacious executive minivans (Mercedes V-Class or similar). For larger delegations, we deploy multiple minivans or Mercedes Sprinter VIP coaches.'
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <>
      <Navbar />
      <main className={styles.faqPage}>
        <section className={styles.hero}>
          <h1 className={styles.title}>
            Frequently Asked <span className={styles.titleHighlight}>Questions</span>
          </h1>
          <p className={styles.subtitle}>
            Everything You Need to Know About Our VIP Transport Services, Airport Pick-ups, Tariffs, and Fleet.
          </p>
        </section>

        <div className={styles.content}>
          {faqList.map((item, idx) => (
            <div 
              key={idx} 
              className={`${styles.accordionItem} ${openIndex === idx ? styles.open : ''}`}
            >
              <div className={styles.accordionHeader} onClick={() => toggleItem(idx)}>
                <span className={styles.questionText}>{item.q}</span>
                <ChevronDown className={styles.icon} size={20} />
              </div>

              {openIndex === idx && (
                <div className={styles.accordionBody}>
                  {item.a}
                </div>
              )}
            </div>
          ))}

          <div style={{ textAlign: 'center', marginTop: '3rem', background: 'rgba(222, 173, 104, 0.08)', padding: '2rem', borderRadius: 24, border: '1px solid rgba(222, 173, 104, 0.3)' }}>
            <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '0.5rem' }}>Have more questions or special requests?</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1.25rem' }}>Our 24/7 VIP Dispatcher is ready to assist you on WhatsApp.</p>
            <button 
              style={{ background: '#25D366', color: '#fff', border: 'none', fontWeight: 800, padding: '0.85rem 1.75rem', borderRadius: 14, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}
              onClick={() => window.open('https://wa.me/212600000000', '_blank')}
            >
              <MessageSquare size={18} /> Contact Dispatcher on WhatsApp
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
