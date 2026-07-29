'use client';

import React from 'react';
import Image from 'next/image';
import { Star, ShieldCheck, CheckCircle2, Award } from 'lucide-react';
import styles from './TestimonialsSection.module.css';

interface Testimonial {
  name: string;
  flag: string;
  country: string;
  avatar: string;
  route: string;
  quote: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah & David Jenkins',
    flag: '🇬🇧',
    country: 'London, United Kingdom',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    route: 'RAK Airport → Palmeraie Riad',
    quote: '"Our flight to Marrakech was delayed by over an hour, but our driver Youssef was waiting patiently in arrivals holding a sign with our name! The Mercedes V-Class was spotless, cold water bottles were ready, and he escorted us right to our Riad door. Flawless 5-star service!"',
    date: 'July 2026'
  },
  {
    name: 'Michael & Elena Chen',
    flag: '🇺🇸',
    country: 'New York, USA',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    route: 'Merzouga 3-Day Sahara Tour',
    quote: '"We booked the 3-day private Sahara tour for our anniversary. The 4x4 Land Cruiser was brand new and extremely comfortable through the High Atlas pass. Our driver was knowledgeable, polite, and made us feel 100% safe. Best experience in Morocco hands down!"',
    date: 'July 2026'
  },
  {
    name: 'Emma Dubois',
    flag: '🇫🇷',
    country: 'Paris, France',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    route: 'Excursion Essaouira Coast',
    quote: '"Le meilleur service de transport à Marrakech! Transparent fixed pricing in DHS with zero hidden costs. Booking online took 2 minutes, and the driver arrived 10 minutes early at our hotel. Highly recommended for families!"',
    date: 'June 2026'
  },
  {
    name: 'Markus & Sophie Weber',
    flag: '🇩🇪',
    country: 'Munich, Germany',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    route: 'Casablanca CMN → Marrakech',
    quote: '"After a long long-haul flight into Casablanca, having a private Mercedes driver meet us was worth every dirham. Smooth drive on the highway, free Wi-Fi in the car, and super professional service. Will book again!"',
    date: 'June 2026'
  },
  {
    name: 'Laura & James Taylor',
    flag: '🇦🇺',
    country: 'Sydney, Australia',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop',
    route: 'Excursion Ourika Valley',
    quote: '"Wonderful day trip to Ourika! Our driver arranged a fantastic local guide for the waterfalls and recommended a breathtaking lunch spot by the river. Reliable, friendly, and top-tier luxury vehicles!"',
    date: 'May 2026'
  },
  {
    name: 'Carlos & Sofia Rodriguez',
    flag: '🇪🇸',
    country: 'Madrid, Spain',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop',
    route: 'Excursion Ouarzazate Kasbahs',
    quote: '"Extremely impressed by Morocco Pro Tours! The baby seat we requested for our 2-year-old was installed and brand new. Driver spoke perfect Spanish and English. 10/10 comfort!"',
    date: 'May 2026'
  }
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className={`testimonials-section ${styles.testimonialsSection}`}>
      <div className="container">
        
        {/* HEADER */}
        <div className={styles.header}>
          <div className={styles.trustBadge}>
            <ShieldCheck size={16} /> Verified International Tourist Reviews
          </div>
          <h2 className={styles.title}>
            What Our Travelers <span className={styles.titleHighlight}>Say</span>
          </h2>
          <p className={styles.subtitle}>
            Over 1,480+ 5-Star Reviews from Travelers Worldwide. Guaranteed Punctuality & Supreme Comfort.
          </p>
        </div>

        {/* OVERALL RATING BANNER */}
        <div className={styles.ratingBanner}>
          <div className={styles.ratingBig}>
            <div className={styles.ratingNum}>4.9</div>
            <div>
              <div className={styles.starsRow}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="var(--primary)" stroke="none" />
                ))}
              </div>
              <div className={styles.ratingCount}>Based on 1,480+ Verified Reviews</div>
            </div>
          </div>

          <div className={styles.badgesGroup}>
            <div className={styles.badgeChip}>
              <Award size={16} style={{ color: 'var(--primary)' }} /> TripAdvisor Travelers&apos; Choice 2025
            </div>
            <div className={styles.badgeChip}>
              <Star size={16} fill="var(--primary)" stroke="none" /> Google 5.0 Rating
            </div>
            <div className={styles.badgeChip}>
              <CheckCircle2 size={16} style={{ color: '#25D366' }} /> 100% Verified Transfers
            </div>
          </div>
        </div>

        {/* TESTIMONIALS CARDS GRID */}
        <div className={`testimonials-grid ${styles.grid}`}>
          {testimonials.map((t, idx) => (
            <div key={idx} className={`testimonial-card ${styles.card}`}>
              <div>
                <div className={styles.cardHeader}>
                  <div className={styles.starsRow}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="var(--primary)" stroke="none" />
                    ))}
                  </div>
                  <span className={styles.routeBadge}>{t.route}</span>
                </div>

                <p className={styles.quoteText}>{t.quote}</p>
              </div>

              <div className={styles.authorRow}>
                <div className={styles.avatar}>
                  <Image src={t.avatar} alt={t.name} fill style={{ objectFit: 'cover' }} unoptimized />
                </div>
                <div className={styles.authorInfo}>
                  <div className={styles.authorName}>
                    {t.name} <span style={{ fontSize: '0.9rem' }}>{t.flag}</span>
                  </div>
                  <span className={styles.authorLoc}>{t.country}</span>
                  <div className={styles.verifiedTag}>
                    <CheckCircle2 size={13} /> Verified Trip • {t.date}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
