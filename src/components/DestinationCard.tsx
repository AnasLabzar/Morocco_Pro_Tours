import React from 'react';
import styles from './DestinationCard.module.css';
import { Button } from './Button';

interface DestinationCardProps {
  title: string;
  price1to4: number;
  price1to8: number;
  image?: string;
  category: 'Transfer' | 'Excursion' | 'City Tour';
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  title,
  price1to4,
  price1to8,
  image = 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=600&auto=format&fit=crop', // default morocco image
  category
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={image} alt={title} className={styles.image} />
        <div className={styles.badge}>{category}</div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        
        <div className={styles.pricing}>
          <div className={styles.priceRow}>
            <span className={styles.pax}>1-4 PAX</span>
            <span className={styles.price}>{price1to4} DHS</span>
          </div>
          <div className={styles.priceRow}>
            <span className={styles.pax}>1-8 PAX</span>
            <span className={styles.price}>{price1to8} DHS</span>
          </div>
        </div>
        
        <div className={styles.footer}>
          <Button variant="primary" className={styles.bookBtn}>Book Now</Button>
        </div>
      </div>
    </div>
  );
};
