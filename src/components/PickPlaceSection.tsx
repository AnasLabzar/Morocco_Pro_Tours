'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Star, ArrowRight, Compass, Plane, Map } from 'lucide-react';
import { tariffs, Tariff } from '@/data/tariffs';
import styles from './PickPlaceSection.module.css';

interface DestinationItem {
  tariff: Tariff;
  image: string;
  subtitle: string;
  rating: string;
  tag: string;
  vehicle: string;
  duration: string;
}

const featuredDestinations: DestinationItem[] = [
  {
    tariff: tariffs.find(t => t.id === 'excursion-ourika') || tariffs[4],
    image: '/images/ourika_valley.png',
    subtitle: 'Atlas Mountains & Waterfalls',
    rating: '4.9/5',
    tag: 'Best Seller',
    vehicle: 'Private Minivan / 4x4',
    duration: 'Full Day'
  },
  {
    tariff: tariffs.find(t => t.id === 'excursion-essaouira') || tariffs[5],
    image: '/images/essaouira_coast.png',
    subtitle: 'Atlantic Coastal City',
    rating: '4.8/5',
    tag: 'Private Escorted',
    vehicle: 'Executive Sedan / Minivan',
    duration: 'Full Day'
  },
  {
    tariff: tariffs.find(t => t.id === 'merzouga-3-jrs') || tariffs[19],
    image: '/images/sahara_camp.png',
    subtitle: 'Merzouga Golden Dunes',
    rating: '4.9/5',
    tag: '5-Star Luxury Camp',
    vehicle: 'Land Cruiser 4x4',
    duration: '3 Days / 2 Nights'
  },
  {
    tariff: tariffs.find(t => t.id === 'excursion-ouarzazate') || tariffs[7],
    image: '/images/ouarzazate_kasbah.png',
    subtitle: 'Kasbah Aït Benhaddou',
    rating: '4.9/5',
    tag: 'UNESCO Heritage',
    vehicle: 'Private 4x4 Vehicle',
    duration: 'Full Day'
  },
  {
    tariff: tariffs.find(t => t.id === 'excursion-ouzoud') || tariffs[6],
    image: '/images/ouzoud_waterfalls.png',
    subtitle: 'Waterfalls & Nature Trail',
    rating: '4.7/5',
    tag: 'Scenic Nature',
    vehicle: 'Comfort Minivan',
    duration: 'Full Day'
  },
  {
    tariff: tariffs.find(t => t.id === 'arrivee-depart') || tariffs[0],
    image: '/images/marrakech_airport.png',
    subtitle: 'VIP Meet & Greet Transfer',
    rating: '5.0/5',
    tag: 'Instant Airport Pick-up',
    vehicle: 'Mercedes V-Class',
    duration: 'Door to Door'
  }
];

export const PickPlaceSection: React.FC = () => {
  const router = useRouter();
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const filteredItems = featuredDestinations.filter(item => {
    if (filterCategory === 'All') return true;
    if (filterCategory === 'Excursion') return item.tariff.category === 'Excursion';
    if (filterCategory === 'Tour') return item.tariff.category === 'Tour';
    if (filterCategory === 'Transfer') return item.tariff.category === 'Transfer';
    return true;
  });

  return (
    <section className={`s3-container ${styles.pickPlaceSection}`}>
      <div className="container">
        
        {/* HEADER */}
        <div className={`s3-header ${styles.s3Header}`}>
          <div className={styles.s3HeaderLeft}>
            <span className={styles.s3Badge}>▪ Real Tariffs & Verified Destinations 2026</span>
            <h2 className={styles.s3Title}>Pick the Place</h2>
          </div>
          <p className={styles.s3Desc}>
            Explore our transparent pricing in DHS with guaranteed luxury vehicles and private drivers.
          </p>
        </div>

        {/* INTERACTIVE CATEGORY TABS */}
        <div className={styles.filterTabs}>
          <button 
            className={`${styles.tabBtn} ${filterCategory === 'All' ? styles.active : ''}`}
            onClick={() => setFilterCategory('All')}
          >
            All Experiences ({featuredDestinations.length})
          </button>
          <button 
            className={`${styles.tabBtn} ${filterCategory === 'Excursion' ? styles.active : ''}`}
            onClick={() => setFilterCategory('Excursion')}
          >
            <Compass size={16} /> Day Excursions
          </button>
          <button 
            className={`${styles.tabBtn} ${filterCategory === 'Tour' ? styles.active : ''}`}
            onClick={() => setFilterCategory('Tour')}
          >
            <Map size={16} /> Desert & City Tours
          </button>
          <button 
            className={`${styles.tabBtn} ${filterCategory === 'Transfer' ? styles.active : ''}`}
            onClick={() => setFilterCategory('Transfer')}
          >
            <Plane size={16} /> Airport Transfers
          </button>
        </div>

        {/* CARDS GRID WITH REAL TARIFF DATA & CUSTOM HD IMAGES */}
        <div className={`s3-grid ${styles.s3Grid}`}>
          {filteredItems.map((item) => (
            <div key={item.tariff.id} className={`s3-card ${styles.s3Card}`}>
              <div className={styles.s3CardImageWrapper}>
                <Image 
                  src={item.image} 
                  alt={item.tariff.name} 
                  fill 
                  style={{ objectFit: 'cover' }} 
                />
                <div className={styles.s3CardBadges}>
                  <span className={styles.s3CardBadge}>
                    <Star size={12} fill="var(--primary)" stroke="none" />
                    {item.rating}
                  </span>
                  <span className={styles.s3CardPriceTag}>
                    {item.tariff.price1to4} DHS
                  </span>
                </div>
              </div>

              <div className={styles.s3CardContent}>
                <div className={styles.s3CardHeaderRow}>
                  <div>
                    <h4 className={styles.s3CardTitle}>{item.tariff.name}</h4>
                    <span className={styles.s3CardSub}>{item.subtitle}</span>
                  </div>
                </div>

                <div className={styles.s3CardFooterRow}>
                  <div className={styles.s3CardDetail}>
                    <span className={styles.s3DetailLabel}>Fleet Vehicle</span>
                    <span className={styles.s3DetailValue}>{item.vehicle}</span>
                  </div>
                  <div className={styles.s3CardDetail}>
                    <span className={styles.s3DetailLabel}>Duration</span>
                    <span className={styles.s3DetailValue}>{item.duration}</span>
                  </div>
                </div>

                <button 
                  className={styles.bookBtn}
                  onClick={() => router.push(`/booking?service=${encodeURIComponent(item.tariff.id)}`)}
                >
                  Book This Service <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
