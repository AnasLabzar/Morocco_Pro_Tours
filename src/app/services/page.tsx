import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { tariffs } from '@/data/tariffs';
import styles from './page.module.css';

export const metadata = {
  title: 'Our Services & Pricing | Morocco Pro Tours',
  description: 'Transparent pricing for premium transport, excursions, and tours across Morocco.',
};

export default function ServicesPage() {
  const categories = ['Transfer', 'Excursion', 'Tour', 'Other'];

  return (
    <>
      <Navbar />
      <main className={styles.servicesPage}>
        <section className={styles.hero}>
          <h1 className={styles.title}>Our Services & Pricing</h1>
          <p className={styles.subtitle}>
            Transparent pricing for premium transport and unforgettable experiences across Morocco. Explore our comprehensive tariff below.
          </p>
        </section>

        <section className={styles.content}>
          {categories.map((category) => {
            const categoryItems = tariffs.filter((t) => t.category === category);
            if (categoryItems.length === 0) return null;

            return (
              <div key={category} className={styles.categorySection}>
                <h2 className={styles.categoryTitle}>{category}s</h2>
                <div className={styles.grid}>
                  {categoryItems.map((item) => (
                    <div key={item.id} className={styles.card}>
                      <h3 className={styles.cardTitle}>{item.name}</h3>
                      
                      <div className={styles.priceContainer}>
                        <div className={styles.priceRow}>
                          <span className={styles.priceLabel}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            1 to 4 PAX
                          </span>
                          <span className={styles.priceValue}>{item.price1to4} DHS {item.note}</span>
                        </div>
                        
                        <div className={styles.priceRow}>
                          <span className={styles.priceLabel}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            1 to 8 PAX
                          </span>
                          <span className={styles.priceValue}>{item.price1to8} DHS {item.note}</span>
                        </div>
                      </div>

                      <div className={styles.bookBtn}>
                        <Link href={`/booking?service=${item.id}`} className={styles.btn}>
                          Book Now
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      </main>
      <Footer />
    </>
  );
}
