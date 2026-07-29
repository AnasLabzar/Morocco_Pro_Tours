'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Menu, X, ArrowRight, ChevronRight } from 'lucide-react';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo} onClick={closeMobileMenu}>
          <ShieldCheck size={24} className={styles.logoIcon} />
          Morocco Pro Tours
        </Link>

        {/* DESKTOP LINKS */}
        <div className={styles.links}>
          <Link href="/services" className={styles.link}>Services</Link>
          <Link href="/fleet" className={styles.link}>Our Fleet</Link>
          <Link href="/about" className={styles.link}>About Us</Link>
          <Link href="/faq" className={styles.link}>FAQ</Link>
          <Link href="/contact" className={styles.link}>Contact</Link>
          
          <Link href="/booking" className={styles.bookNavBtn}>
            Reserve Ride <ArrowRight size={14} />
          </Link>
        </div>

        {/* MOBILE HAMBURGER TOGGLE */}
        <button 
          className={styles.mobileToggle} 
          onClick={toggleMobileMenu}
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className={styles.mobileDrawer}>
          <Link href="/services" className={styles.mobileLink} onClick={closeMobileMenu}>
            Services <ChevronRight size={18} style={{ color: 'var(--primary)' }} />
          </Link>
          <Link href="/fleet" className={styles.mobileLink} onClick={closeMobileMenu}>
            Our Fleet <ChevronRight size={18} style={{ color: 'var(--primary)' }} />
          </Link>
          <Link href="/about" className={styles.mobileLink} onClick={closeMobileMenu}>
            About Us <ChevronRight size={18} style={{ color: 'var(--primary)' }} />
          </Link>
          <Link href="/faq" className={styles.mobileLink} onClick={closeMobileMenu}>
            FAQ <ChevronRight size={18} style={{ color: 'var(--primary)' }} />
          </Link>
          <Link href="/contact" className={styles.mobileLink} onClick={closeMobileMenu}>
            Contact & 24/7 Dispatch <ChevronRight size={18} style={{ color: 'var(--primary)' }} />
          </Link>

          <Link 
            href="/booking" 
            className={styles.bookNavBtn} 
            onClick={closeMobileMenu}
            style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', borderRadius: 16, fontSize: '1rem', marginTop: '0.5rem' }}
          >
            Reserve Your Ride <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </nav>
  );
};
