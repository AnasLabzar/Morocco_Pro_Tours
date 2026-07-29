'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Phone, Mail, MapPin, MessageSquare, Send, Clock, CheckCircle2 } from 'lucide-react';
import styles from './page.module.css';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main className={styles.contactPage}>
        <section className={styles.hero}>
          <h1 className={styles.title}>
            Contact & <span className={styles.titleHighlight}>24/7 VIP Dispatch</span>
          </h1>
          <p className={styles.subtitle}>
            Have a custom travel itinerary, corporate group transfer, or last-minute flight inquiry? Our team is at your service 24/7.
          </p>
        </section>

        <div className={styles.content}>
          {/* DIRECT INFO CARD */}
          <div className={styles.infoCard}>
            <div>
              <h2 style={{ fontSize: '1.6rem', color: '#fff', marginBottom: '1.5rem' }}>Direct Contact Information</h2>
              
              <div className={styles.infoGroup}>
                <div className={styles.infoIcon}>
                  <Phone size={22} />
                </div>
                <div>
                  <div className={styles.infoLabel}>24/7 Emergency Helpline</div>
                  <div className={styles.infoVal}>+212 600 000 000</div>
                </div>
              </div>

              <div className={styles.infoGroup} style={{ marginTop: '1.25rem' }}>
                <div className={styles.infoIcon}>
                  <Mail size={22} />
                </div>
                <div>
                  <div className={styles.infoLabel}>Email Inquiries & Quotes</div>
                  <div className={styles.infoVal}>contact@moroccoprotours.com</div>
                </div>
              </div>

              <div className={styles.infoGroup} style={{ marginTop: '1.25rem' }}>
                <div className={styles.infoIcon}>
                  <MapPin size={22} />
                </div>
                <div>
                  <div className={styles.infoLabel}>Headquarters Address</div>
                  <div className={styles.infoVal}>Avenue Mohammed V, Gueliz, Marrakech</div>
                </div>
              </div>
            </div>

            <button 
              className={styles.whatsappBtn}
              onClick={() => window.open('https://wa.me/212600000000', '_blank')}
            >
              <MessageSquare size={20} /> Connect via WhatsApp Dispatch
            </button>
          </div>

          {/* FORM CARD */}
          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>Send Us a Message</h2>

            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <CheckCircle2 size={50} style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.5rem', color: '#fff' }}>Thank You!</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: '0.5rem' }}>Your message has been received. Our VIP dispatcher will reply within 15 minutes.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Your Full Name</label>
                  <input type="text" className={styles.input} placeholder="John Doe" required />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Email Address</label>
                  <input type="email" className={styles.input} placeholder="john@example.com" required />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone / WhatsApp Number</label>
                  <input type="tel" className={styles.input} placeholder="+212 600 000 000" required />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Your Message / Custom Itinerary</label>
                  <textarea className={styles.textarea} rows={4} placeholder="Tell us about your trip dates, group size, or special requirements..." required />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  <Send size={18} /> Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
