'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Users, Briefcase, Wifi, ShieldCheck, Sparkles, ArrowRight, Wind } from 'lucide-react';
import styles from './page.module.css';

const fleetData = [
  {
    id: 'mercedes-vclass',
    name: 'Mercedes-Benz V-Class / VIP Minivan',
    badge: 'Executive Group Favorite',
    image: '/images/marrakech_airport.png',
    desc: 'The gold standard for luxury group transfers, corporate travel, and family excursions. Features full leather seating, rear privacy glass, and whisper-quiet cabin acoustics.',
    pax: 'Up to 8 Passengers',
    bags: '8 Large Suitcases',
    amenities: ['Free High-Speed Wi-Fi', 'Complimentary Mineral Water', 'Tri-Zone Climate Control', 'Leather Captain Seats', 'USB Fast Chargers']
  },
  {
    id: 'mercedes-eclass',
    name: 'Mercedes-Benz E-Class / S-Class Sedan',
    badge: 'VIP Executive Sedan',
    image: '/images/marrakech_medina.png',
    desc: 'Pure luxury for individual travelers, couples, and VIP airport transfers. Smooth pneumatic suspension, heated leather seats, and ambient lighting.',
    pax: 'Up to 3 Passengers',
    bags: '3 Suitcases',
    amenities: ['Executive Rear Seating', 'Free Wi-Fi', 'Bottled Mineral Water', 'Live Radar Flight Tracking', 'Suit Attire Driver']
  },
  {
    id: 'land-cruiser-4x4',
    name: 'Toyota Land Cruiser 200 / Prado 4x4',
    badge: 'Atlas & Sahara Off-Road Leader',
    image: '/images/atlas_mountains.png',
    desc: 'Engineered for mountain passes and desert expeditions. Unmatched safety, high ground clearance, and climate-controlled comfort for High Atlas and Merzouga journeys.',
    pax: 'Up to 6 Passengers',
    bags: '5 Large Suitcases',
    amenities: ['4WD Mountain Performance', 'All-Terrain Comfort', 'Climate Control', 'Emergency First Aid Kit', 'Panoramas Moonroof']
  },
  {
    id: 'sprinter-vip',
    name: 'Mercedes-Benz Sprinter VIP Coach',
    badge: 'Large VIP Logistics',
    image: '/images/sahara_camp.png',
    desc: 'Designed for large private groups, wedding delegations, and corporate events. High-top ceiling, individual leather recliners, and luggage compartment.',
    pax: 'Up to 17 Passengers',
    bags: '17 Large Suitcases',
    amenities: ['Standing Headroom', 'Reclining Leather Seats', 'PA Audio System', 'Dual AC Compressors', 'Dedicated Cargo Bay']
  }
];

export default function FleetPage() {
  const router = useRouter();

  return (
    <>
      <Navbar />
      <main className={styles.fleetPage}>
        <section className={styles.hero}>
          <h1 className={styles.title}>
            Our Executive <span className={styles.titleHighlight}>Luxury Fleet</span>
          </h1>
          <p className={styles.subtitle}>
            100% Licensed, Insured, and Meticulously Maintained Vehicles. Experience Supreme Comfort Across Morocco.
          </p>
        </section>

        <div className={styles.content}>
          {fleetData.map((item) => (
            <div key={item.id} className={styles.fleetCard}>
              <div className={styles.imgWrapper}>
                <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
              </div>

              <div className={styles.fleetDetails}>
                <div>
                  <span className={styles.fleetBadge}>{item.badge}</span>
                  <h2 className={styles.fleetName}>{item.name}</h2>
                  <p className={styles.fleetDesc}>{item.desc}</p>

                  <div className={styles.specsGrid}>
                    <div className={styles.specItem}>
                      <Users size={18} className={styles.specIcon} />
                      <span>{item.pax}</span>
                    </div>
                    <div className={styles.specItem}>
                      <Briefcase size={18} className={styles.specIcon} />
                      <span>{item.bags}</span>
                    </div>
                  </div>

                  <div className={styles.amenitiesRow}>
                    {item.amenities.map(a => (
                      <span key={a} className={styles.chip}>✓ {a}</span>
                    ))}
                  </div>
                </div>

                <button 
                  className={styles.bookBtn}
                  onClick={() => router.push(`/booking?pax=${item.pax.includes('8') ? '8' : '4'}`)}
                >
                  Reserve This Vehicle Class <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
