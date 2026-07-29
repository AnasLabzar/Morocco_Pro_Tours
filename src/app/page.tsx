'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BookingWidget } from '@/components/BookingWidget';
import { HeroSlider } from '@/components/HeroSlider';
import { PickPlaceSection } from '@/components/PickPlaceSection';
import { ServicesShowcase } from '@/components/ServicesShowcase';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { WhyChooseUsBento } from '@/components/WhyChooseUsBento';
import { ExecutiveCtaBanner } from '@/components/ExecutiveCtaBanner';
import { Heart, Star } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import styles from './page.module.css';

export default function Home() {
  const container = useRef(null);

  // Silky-Smooth Light GSAP Animation for Hero Entry (No scroll blocking)
  useGSAP(() => {
    gsap.from('.booking-bar', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      delay: 0.5
    });
  }, { scope: container });

  return (
    <div className={styles.container} ref={container}>
      <Navbar />

      <main className={styles.main}>
        {/* HERO SECTION WITH AUTO-PLAYING HD CAROUSEL & BOOKING BAR */}
        <section className={styles.heroSection}>
          <HeroSlider>
            <BookingWidget />
          </HeroSlider>
        </section>

        {/* SECTION 2: GOING PLACES (HIGH CONTRAST & LUXURY PRO CARDS) */}
        <section className={`s2-container ${styles.goingPlacesSection}`}>
          <div className="container">
            
            <div className={`s2-title-group ${styles.s2Header}`}>
              <div className={styles.s2TopStats}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Heart size={14} fill="var(--primary)" stroke="none" /> Morocco Pro Tours
                </span>
                <span>•</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Star size={14} fill="var(--primary)" stroke="none" /> 5,000+ Satisfied Travelers
                </span>
              </div>
              <h2 className={styles.s2Title}>
                Morocco Pro Tours means<br/>
                <span className={styles.s2TitleHighlight}>Going Places</span>
              </h2>
              <div className={styles.compassLine}>
                <span className={styles.compassDot}></span>
              </div>
            </div>

            <div className={styles.s2ContentGrid}>
              <div className={`s2-left ${styles.s2LeftText}`}>
                <div className={styles.s2ValueBadge}>▪ 01 Our Promise</div>
                <h3 className={styles.s2Subheading}>Not Your Boring<br/>Travel Agent</h3>
                <p className={styles.s2Paragraph}>
                  We design seamless, high-end private transfers and luxury excursions tailored to your exact rhythm.
                </p>
                <button 
                  className={styles.blackBtn}
                  onClick={() => window.location.href = '/services'}
                >
                  Explore Services &rarr;
                </button>
              </div>

              <div className={styles.s2RightImages}>
                <div className={`s2-img-1 ${styles.imgWrapper1}`}>
                  <span className={styles.imgBadge}>
                    <Star size={12} fill="var(--primary)" stroke="none" style={{ marginRight: 4, verticalAlign: 'middle' }} /> 
                    4.9 Superb
                  </span>
                  <Image src="/images/sahara_camp.png" alt="Merzouga Sahara" fill style={{objectFit: 'cover'}} />
                  <div className={styles.imgCaption}>
                    <h4 className={styles.imgCaptionTitle}>Merzouga Sahara Desert</h4>
                    <span className={styles.imgCaptionSub}>5-Star Luxury Desert Expeditions</span>
                  </div>
                </div>
                <div className={styles.imgStackRight}>
                  <div className={`s2-img-2 ${styles.imgWrapper2}`}>
                    <span className={styles.imgBadge}>
                      <Star size={12} fill="var(--primary)" stroke="none" style={{ marginRight: 4, verticalAlign: 'middle' }} /> 
                      4.9 Scenic
                    </span>
                    <Image src="/images/atlas_mountains.png" alt="Atlas Mountains" fill style={{objectFit: 'cover'}} />
                    <div className={styles.imgCaption}>
                      <h4 className={styles.imgCaptionTitle}>High Atlas Pass</h4>
                      <span className={styles.imgCaptionSub}>Executive 4x4 Mountain Rides</span>
                    </div>
                  </div>
                  <div className={`s2-img-3 ${styles.imgWrapper3}`}>
                    <span className={styles.imgBadge}>
                      <Star size={12} fill="var(--primary)" stroke="none" style={{ marginRight: 4, verticalAlign: 'middle' }} /> 
                      4.8 Culture
                    </span>
                    <Image src="/images/marrakech_medina.png" alt="Marrakech Medina" fill style={{objectFit: 'cover'}} />
                    <div className={styles.imgCaption}>
                      <h4 className={styles.imgCaptionTitle}>Marrakech Medina</h4>
                      <span className={styles.imgCaptionSub}>Guided Monument Tours</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </section>

        {/* SECTION 3: PICK THE PLACE (REAL TARIFF DATA & CATEGORY FILTERS) */}
        <PickPlaceSection />

        {/* SECTION 4: SERVICES SHOWCASE (ANIMATED SVG & HIGH-CONTRAST GOLD GLASS CARDS) */}
        <ServicesShowcase />

        {/* LUXURY FLEET SECTION */}
        <section className={`fleet-section ${styles.fleetSection}`}>
          <div className="container">
            <div className={styles.fleetHeader}>
              <h2 className={styles.fleetTitle}>Our Luxury Fleet</h2>
              <p className={styles.s4Desc}>Travel in ultimate comfort and style.</p>
            </div>
            <div className={styles.fleetGrid}>
              <div className={`fleet-card ${styles.fleetCard}`}>
                <div className={styles.fleetImgWrapper}>
                  <Image src="/images/marrakech_airport.png" alt="Luxury Minivan" fill style={{objectFit: 'cover'}} />
                </div>
                <div className={styles.fleetContent}>
                  <h3 className={styles.fleetCardTitle}>Mercedes-Benz V-Class Minivan</h3>
                  <p className={styles.fleetDesc}>Spacious, air-conditioned executive minivan with leather interior, perfect for groups and families up to 8 pax.</p>
                </div>
              </div>
              <div className={`fleet-card ${styles.fleetCard}`}>
                <div className={styles.fleetImgWrapper}>
                  <Image src="/images/atlas_mountains.png" alt="4x4 Vehicle" fill style={{objectFit: 'cover'}} />
                </div>
                <div className={styles.fleetContent}>
                  <h3 className={styles.fleetCardTitle}>Toyota Land Cruiser 4x4</h3>
                  <p className={styles.fleetDesc}>Robust and comfortable 4x4 for navigating the High Atlas Mountains and Sahara dunes in supreme safety.</p>
                </div>
              </div>
              <div className={`fleet-card ${styles.fleetCard}`}>
                <div className={styles.fleetImgWrapper}>
                  <Image src="/images/marrakech_medina.png" alt="Executive Sedan" fill style={{objectFit: 'cover'}} />
                </div>
                <div className={styles.fleetContent}>
                  <h3 className={styles.fleetCardTitle}>Mercedes Executive Sedans</h3>
                  <p className={styles.fleetDesc}>Elegant rides for VIP airport transfers and intercity business travel.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* IMMERSIVE GALLERY SECTION */}
        <section className={`gallery-section ${styles.gallerySection}`}>
          <div className="container">
            <div className={styles.galleryHeader}>
              <h2 className={styles.fleetTitle}>Discover Morocco</h2>
              <p className={styles.s4Desc}>Glimpses of the unforgettable moments awaiting you.</p>
            </div>
          </div>
          <div className={styles.galleryGrid}>
            <div className={`gallery-item ${styles.galleryItem}`}>
              <Image src="/images/sahara_camp.png" alt="Sahara Desert" fill style={{objectFit: 'cover'}} />
              <div className={styles.galleryOverlay}><span className={styles.galleryTitle}>Sahara Dunes</span></div>
            </div>
            <div className={`gallery-item ${styles.galleryItem}`}>
              <Image src="/images/ouarzazate_kasbah.png" alt="Kasbah" fill style={{objectFit: 'cover'}} />
              <div className={styles.galleryOverlay}><span className={styles.galleryTitle}>Ancient Kasbahs</span></div>
            </div>
            <div className={`gallery-item ${styles.galleryItem}`}>
              <Image src="/images/essaouira_coast.png" alt="Essaouira Coast" fill style={{objectFit: 'cover'}} />
              <div className={styles.galleryOverlay}><span className={styles.galleryTitle}>Coastal Charm</span></div>
            </div>
            <div className={`gallery-item ${styles.galleryItem}`}>
              <Image src="/images/marrakech_medina.png" alt="Marrakech" fill style={{objectFit: 'cover'}} />
              <div className={styles.galleryOverlay}><span className={styles.galleryTitle}>Vibrant Markets</span></div>
            </div>
          </div>
        </section>

        {/* LUXURY VERIFIED TESTIMONIALS & TRUST SECTION */}
        <TestimonialsSection />

        {/* WHY CHOOSE US BENTO GRID SECTION */}
        <WhyChooseUsBento />

        {/* SENIOR EXPERT UI/UX EXECUTIVE CTA BANNER */}
        <ExecutiveCtaBanner />
      </main>
      <Footer />
    </div>
  );
}
