'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { tariffs, Tariff } from '@/data/tariffs';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  Baby, 
  Plane, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles,
  User,
  CreditCard,
  MessageSquare,
  AlertTriangle,
  Info
} from 'lucide-react';
import styles from './page.module.css';

// Keyword to Tariff Mapper to prevent pricing exploitation
function detectIntercityTariff(locationText: string): { matchedTariff?: Tariff; matchedCity?: string } {
  if (!locationText) return {};
  const lower = locationText.toLowerCase();

  if (lower.includes('essaouira')) return { matchedTariff: tariffs.find(t => t.id === 'excursion-essaouira'), matchedCity: 'Essaouira' };
  if (lower.includes('casa') || lower.includes('casablanca')) return { matchedTariff: tariffs.find(t => t.id === 'casa-aeroport'), matchedCity: 'Casablanca' };
  if (lower.includes('agadir') || lower.includes('taghazoute')) return { matchedTariff: tariffs.find(t => t.id === 'transfert-agadir'), matchedCity: 'Agadir' };
  if (lower.includes('ouzoud')) return { matchedTariff: tariffs.find(t => t.id === 'excursion-ouzoud'), matchedCity: 'Ouzoud' };
  if (lower.includes('ouarzazate')) return { matchedTariff: tariffs.find(t => t.id === 'excursion-ouarzazate'), matchedCity: 'Ouarzazate' };
  if (lower.includes('ourika')) return { matchedTariff: tariffs.find(t => t.id === 'excursion-ourika'), matchedCity: 'Ourika' };
  if (lower.includes('rabat')) return { matchedTariff: tariffs.find(t => t.id === 'transfert-rabat'), matchedCity: 'Rabat' };
  if (lower.includes('fes') || lower.includes('fez')) return { matchedTariff: tariffs.find(t => t.id === 'transfert-fes'), matchedCity: 'Fes' };
  if (lower.includes('tanger') || lower.includes('tangier')) return { matchedTariff: tariffs.find(t => t.id === 'transfert-tanger'), matchedCity: 'Tanger' };
  if (lower.includes('merzouga')) return { matchedTariff: tariffs.find(t => t.id === 'merzouga-3-jrs'), matchedCity: 'Merzouga' };
  if (lower.includes('imlil')) return { matchedTariff: tariffs.find(t => t.id === 'excursion-imlil'), matchedCity: 'Imlil' };

  return {};
}

function BookingContent() {
  const searchParams = useSearchParams();
  const initialServiceId = searchParams.get('service') || 'arrivee-depart';
  const initialCustomAddress = searchParams.get('customAddress') || '';
  const rawPax = searchParams.get('pax');
  
  let initialPax = 1;
  if (rawPax === '1-8' || rawPax === '8') initialPax = 8;
  else if (rawPax === '1-4' || rawPax === '4') initialPax = 4;
  else if (rawPax && !isNaN(parseInt(rawPax))) initialPax = parseInt(rawPax);
  
  const rawDate = searchParams.get('date');
  let initialDate = '';
  if (rawDate) {
    const parsed = new Date(rawDate);
    if (!isNaN(parsed.getTime())) {
      initialDate = parsed.toISOString().split('T')[0];
    }
  } else {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    initialDate = tomorrow.toISOString().split('T')[0];
  }

  // Stepper State
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form Field States
  const [serviceId, setServiceId] = useState<string>(initialServiceId);
  const [pickupDate, setPickupDate] = useState<string>(initialDate);
  const [pickupTime, setPickupTime] = useState<string>('12:00');
  const [pickupLocation, setPickupLocation] = useState<string>('Marrakech Menara Airport (RAK)');
  const [flightNumber, setFlightNumber] = useState<string>('');
  const [dropoffLocation, setDropoffLocation] = useState<string>(initialCustomAddress || 'Riad / Hotel in Marrakech');

  const [paxCount, setPaxCount] = useState<number>(initialPax);
  const [luggageCount, setLuggageCount] = useState<number>(2);
  const [childSeatRequired, setChildSeatRequired] = useState<boolean>(false);
  const [flightTracking, setFlightTracking] = useState<boolean>(true);

  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [specialNotes, setSpecialNotes] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');

  // Confirmation Modal State
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [bookingRef, setBookingRef] = useState<string>('');

  // SMART PRICING PROTECTION LOGIC
  const baseTariff = tariffs.find(t => t.id === serviceId) || tariffs[0];
  const detected = detectIntercityTariff(dropoffLocation);

  // Determine if user entered a custom distant destination while keeping local transfer selected
  const activeTariff = (baseTariff.id === 'arrivee-depart' && detected.matchedTariff) 
    ? detected.matchedTariff 
    : baseTariff;

  const isAutoAdjusted = (baseTariff.id === 'arrivee-depart' && detected.matchedTariff);
  
  // Is this an unknown custom address outside local Marrakech?
  const isCustomAddress = dropoffLocation.length > 5 && 
    !dropoffLocation.toLowerCase().includes('marrakech') && 
    !dropoffLocation.toLowerCase().includes('medina') && 
    !dropoffLocation.toLowerCase().includes('gueliz') && 
    !dropoffLocation.toLowerCase().includes('palmeraie') &&
    !detected.matchedTariff &&
    baseTariff.id === 'arrivee-depart';

  let basePrice = activeTariff.price1to4;
  let fleetVehicle = 'Standard Luxury Vehicle (1-4 Pax)';

  if (paxCount > 4 && paxCount <= 8) {
    basePrice = activeTariff.price1to8;
    fleetVehicle = 'Executive Minivan (5-8 Pax)';
  } else if (paxCount > 8) {
    const fleetCount = Math.ceil(paxCount / 8);
    basePrice = fleetCount * activeTariff.price1to8;
    fleetVehicle = `Group Logistics (${fleetCount} Executive Minivans)`;
  }

  const childSeatFee = childSeatRequired ? 50 : 0;
  const totalPriceDHS = basePrice + childSeatFee;
  const totalPriceEUR = Math.round(totalPriceDHS / 10.8);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    } else {
      const ref = 'MPT-' + Math.floor(100000 + Math.random() * 900000);
      setBookingRef(ref);
      setIsModalOpen(true);
    }
  };

  const handleWhatsAppSend = () => {
    const quoteNote = isCustomAddress ? '%0A*Note:* Custom Route Flagged (Pending Dispatch Quote Confirmation)' : '';
    const msg = `*NEW RESERVATION REQUEST (${bookingRef})*%0A%0A` +
      `*Service:* ${activeTariff.name}%0A` +
      `*Date:* ${pickupDate} at ${pickupTime}%0A` +
      `*Passengers:* ${paxCount} Pax (${luggageCount} Luggage)%0A` +
      `*Pick-up:* ${pickupLocation} ${flightNumber ? '(Flight: ' + flightNumber + ')' : ''}%0A` +
      `*Drop-off:* ${dropoffLocation}%0A` +
      `*Passenger Name:* ${fullName}%0A` +
      `*Phone:* ${phone}%0A` +
      `*Estimated Price:* ${isCustomAddress ? 'Quote Requested' : totalPriceDHS + ' DHS (~' + totalPriceEUR + '€)'}` +
      quoteNote;
    window.open(`https://wa.me/212600000000?text=${msg}`, '_blank');
  };

  return (
    <>
      <main className={styles.bookingPage}>
        {/* HERO SECTION */}
        <section className={styles.hero}>
          <div className={styles.heroBadge}>
            <Sparkles size={14} /> VIP Luxury Transport Reservation
          </div>
          <h1 className={styles.title}>
            Reserve Your <span className={styles.titleHighlight}>Executive Journey</span>
          </h1>
          <p className={styles.subtitle}>
            Transparent fixed pricing in DHS. Guaranteed Mercedes-Benz fleet, professional drivers, and flight tracking included.
          </p>

          {/* STEPPER PROGRESS ROW */}
          <div className={styles.stepperContainer}>
            <div className={styles.stepperRow}>
              <div className={styles.stepperTrack}>
                <div 
                  className={styles.stepperProgress} 
                  style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
                ></div>
              </div>

              <div 
                className={`${styles.stepItem} ${currentStep >= 1 ? styles.active : ''} ${currentStep > 1 ? styles.completed : ''}`}
                onClick={() => setCurrentStep(1)}
              >
                <div className={styles.stepNumber}>1</div>
                <span className={styles.stepLabel}>Schedule & Route</span>
              </div>

              <div 
                className={`${styles.stepItem} ${currentStep >= 2 ? styles.active : ''} ${currentStep > 2 ? styles.completed : ''}`}
                onClick={() => setCurrentStep(2)}
              >
                <div className={styles.stepNumber}>2</div>
                <span className={styles.stepLabel}>Fleet & Luggage</span>
              </div>

              <div 
                className={`${styles.stepItem} ${currentStep >= 3 ? styles.active : ''} ${currentStep > 3 ? styles.completed : ''}`}
                onClick={() => setCurrentStep(3)}
              >
                <div className={styles.stepNumber}>3</div>
                <span className={styles.stepLabel}>Passenger Info</span>
              </div>

              <div 
                className={`${styles.stepItem} ${currentStep >= 4 ? styles.active : ''}`}
                onClick={() => setCurrentStep(4)}
              >
                <div className={styles.stepNumber}>4</div>
                <span className={styles.stepLabel}>Review & Confirm</span>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN FORM AND SUMMARY LAYOUT */}
        <div className={styles.content}>
          
          {/* STEPPER FORM CARD */}
          <form className={styles.formSection} onSubmit={handleNext}>
            
            {/* STEP 1: SCHEDULE & ROUTE */}
            {currentStep === 1 && (
              <div>
                <h2 className={styles.sectionHeading}>
                  <CalendarIcon className={styles.perkIcon} size={22} />
                  Step 1: Schedule & Route Details
                </h2>

                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Select Base Service</label>
                    <select 
                      className={styles.select}
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      required
                    >
                      {tariffs.map(t => (
                        <option key={t.id} value={t.id}>
                          {t.name} ({t.category}) — {t.price1to4} DHS
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={`${styles.formGrid} ${styles.formGrid2}`}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Date of Pick-up</label>
                      <input 
                        type="date" 
                        className={styles.input} 
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Pick-up Time</label>
                      <input 
                        type="time" 
                        className={styles.input} 
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Pick-up Address / Airport</label>
                    <input 
                      type="text" 
                      className={styles.input} 
                      placeholder="e.g. Marrakech Airport (RAK) or Hotel Address" 
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Flight Number (Optional - for Airport Arrivals)</label>
                    <input 
                      type="text" 
                      className={styles.input} 
                      placeholder="e.g. AT740 / VY8250 (We track your flight live)" 
                      value={flightNumber}
                      onChange={(e) => setFlightNumber(e.target.value)}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Drop-off Location / Riad Name / Destination City</label>
                    <input 
                      type="text" 
                      className={styles.input} 
                      placeholder="e.g. Riad Yasmine (Marrakech) or Casablanca / Essaouira" 
                      value={dropoffLocation}
                      onChange={(e) => setDropoffLocation(e.target.value)}
                      required
                    />
                    
                    {/* SMART PRICING NOTICES */}
                    {isAutoAdjusted && (
                      <div style={{ background: 'rgba(222, 173, 104, 0.12)', border: '1px solid var(--primary)', padding: '0.75rem 1rem', borderRadius: 12, marginTop: '0.5rem', fontSize: '0.85rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Sparkles size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                        <span><strong>Intercity Route Matched:</strong> Tariff auto-adjusted to {detected.matchedCity} ({activeTariff.price1to4} DHS).</span>
                      </div>
                    )}

                    {isCustomAddress && (
                      <div style={{ background: 'rgba(255, 193, 7, 0.12)', border: '1px solid #ffc107', padding: '0.75rem 1rem', borderRadius: 12, marginTop: '0.5rem', fontSize: '0.85rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <AlertTriangle size={16} style={{ color: '#ffc107', flexShrink: 0 }} />
                        <span><strong>Custom Long-Distance Route:</strong> Local Marrakech rate (100 DHS) applies to local city limits. A custom quote will be confirmed by dispatch.</span>
                      </div>
                    )}

                    {!isAutoAdjusted && !isCustomAddress && (
                      <small style={{ color: 'rgba(255,255,255,0.6)', marginTop: '0.4rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Info size={13} /> Local transfer rate applies to Marrakech City (Medina, Gueliz, Palmeraie).
                      </small>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: FLEET & LUGGAGE */}
            {currentStep === 2 && (
              <div>
                <h2 className={styles.sectionHeading}>
                  <Users className={styles.perkIcon} size={22} />
                  Step 2: Passengers, Luggage & Extras
                </h2>

                <div className={styles.formGrid}>
                  {/* Passenger Counter */}
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Number of Passengers</label>
                    <div className={styles.counterBox}>
                      <button 
                        type="button" 
                        className={styles.counterBtn}
                        onClick={() => setPaxCount(prev => Math.max(1, prev - 1))}
                        disabled={paxCount <= 1}
                      >
                        -
                      </button>
                      <input 
                        type="number" 
                        className={styles.counterInput}
                        value={paxCount}
                        onChange={(e) => setPaxCount(Math.max(1, parseInt(e.target.value) || 1))}
                      />
                      <button 
                        type="button" 
                        className={styles.counterBtn}
                        onClick={() => setPaxCount(prev => prev + 1)}
                      >
                        +
                      </button>
                      <span style={{ marginLeft: 'auto', fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>
                        {fleetVehicle}
                      </span>
                    </div>
                  </div>

                  {/* Luggage Counter */}
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Suitcases / Large Bags</label>
                    <div className={styles.counterBox}>
                      <button 
                        type="button" 
                        className={styles.counterBtn}
                        onClick={() => setLuggageCount(prev => Math.max(0, prev - 1))}
                      >
                        -
                      </button>
                      <input 
                        type="number" 
                        className={styles.counterInput}
                        value={luggageCount}
                        onChange={(e) => setLuggageCount(Math.max(0, parseInt(e.target.value) || 0))}
                      />
                      <button 
                        type="button" 
                        className={styles.counterBtn}
                        onClick={() => setLuggageCount(prev => prev + 1)}
                      >
                        +
                      </button>
                      <span style={{ marginLeft: 'auto', fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>
                        Large Suitcases
                      </span>
                    </div>
                  </div>

                  {/* Addons */}
                  <div className={styles.formGroup} style={{ marginTop: '0.5rem' }}>
                    <label className={styles.label}>VIP Add-ons</label>
                    
                    <div 
                      className={`${styles.addonCard} ${childSeatRequired ? styles.selected : ''}`}
                      onClick={() => setChildSeatRequired(!childSeatRequired)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Baby size={20} className={styles.perkIcon} />
                        <div>
                          <div style={{ fontWeight: 600 }}>Baby / Child Safety Seat</div>
                          <small style={{ color: 'rgba(255,255,255,0.6)' }}>Recommended for toddlers & infants</small>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontWeight: 700, color: 'var(--primary)' }}>+50 DHS</span>
                        <input 
                          type="checkbox" 
                          className={styles.checkbox}
                          checked={childSeatRequired}
                          onChange={(e) => setChildSeatRequired(e.target.checked)}
                        />
                      </div>
                    </div>

                    <div 
                      className={`${styles.addonCard} ${flightTracking ? styles.selected : ''}`}
                      style={{ marginTop: '0.75rem' }}
                      onClick={() => setFlightTracking(!flightTracking)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Plane size={20} className={styles.perkIcon} />
                        <div>
                          <div style={{ fontWeight: 600 }}>Live Flight Delay Tracking</div>
                          <small style={{ color: 'rgba(255,255,255,0.6)' }}>Driver waits automatically if flight is delayed</small>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontWeight: 700, color: '#25D366' }}>INCLUDED FREE</span>
                        <input 
                          type="checkbox" 
                          className={styles.checkbox}
                          checked={flightTracking}
                          onChange={(e) => setFlightTracking(e.target.checked)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: PASSENGER INFO */}
            {currentStep === 3 && (
              <div>
                <h2 className={styles.sectionHeading}>
                  <User className={styles.perkIcon} size={22} />
                  Step 3: Passenger Contact Details
                </h2>

                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Lead Passenger Full Name</label>
                    <input 
                      type="text" 
                      className={styles.input} 
                      placeholder="e.g. John Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>

                  <div className={`${styles.formGrid} ${styles.formGrid2}`}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>WhatsApp / Phone Number</label>
                      <input 
                        type="tel" 
                        className={styles.input} 
                        placeholder="+212 600 000 000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label}>Email Address</label>
                      <input 
                        type="email" 
                        className={styles.input} 
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Special Requests / Driver Notes (Optional)</label>
                    <textarea 
                      className={styles.textarea}
                      rows={3}
                      placeholder="e.g. Extra stop at supermarket, wheelchair access, surfboard rack..."
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: REVIEW & CONFIRM */}
            {currentStep === 4 && (
              <div>
                <h2 className={styles.sectionHeading}>
                  <CheckCircle2 className={styles.perkIcon} size={22} />
                  Step 4: Final Review & Payment Preference
                </h2>

                <div className={styles.formGrid}>
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: 16, border: '1px solid rgba(255,255,255,0.08)' }}>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--primary)', marginBottom: '0.75rem' }}>Reservation Overview</h3>
                    <p style={{ margin: '0.25rem 0' }}><strong>Active Tariff:</strong> {activeTariff.name}</p>
                    <p style={{ margin: '0.25rem 0' }}><strong>Date & Time:</strong> {pickupDate} at {pickupTime}</p>
                    <p style={{ margin: '0.25rem 0' }}><strong>Passengers:</strong> {paxCount} Pax ({luggageCount} Suitcases)</p>
                    <p style={{ margin: '0.25rem 0' }}><strong>Pick-up:</strong> {pickupLocation} {flightNumber ? `(Flight #${flightNumber})` : ''}</p>
                    <p style={{ margin: '0.25rem 0' }}><strong>Drop-off:</strong> {dropoffLocation}</p>
                    <p style={{ margin: '0.25rem 0' }}><strong>Lead Passenger:</strong> {fullName} ({phone})</p>
                  </div>

                  <div className={styles.formGroup} style={{ marginTop: '1rem' }}>
                    <label className={styles.label}>Payment Method Preference</label>
                    
                    <div 
                      className={`${styles.addonCard} ${paymentMethod === 'cash' ? styles.selected : ''}`}
                      onClick={() => setPaymentMethod('cash')}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <CreditCard size={20} className={styles.perkIcon} />
                        <div>
                          <div style={{ fontWeight: 600 }}>Pay Driver Upon Arrival</div>
                          <small style={{ color: 'rgba(255,255,255,0.6)' }}>Cash or Credit Card directly to your private driver</small>
                        </div>
                      </div>
                      <input 
                        type="radio" 
                        name="payment" 
                        className={styles.checkbox}
                        checked={paymentMethod === 'cash'}
                        onChange={() => setPaymentMethod('cash')}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* BUTTON NAVIGATION ROW */}
            <div className={styles.btnRow}>
              {currentStep > 1 && (
                <button 
                  type="button" 
                  className={styles.btnSecondary}
                  onClick={() => setCurrentStep(prev => prev - 1)}
                >
                  <ArrowLeft size={16} style={{ marginRight: 6 }} /> Previous Step
                </button>
              )}

              <button 
                type="submit" 
                className={styles.btnPrimary}
                style={{ marginLeft: currentStep === 1 ? 'auto' : '0' }}
              >
                {currentStep < 4 ? (
                  <>Continue to Step {currentStep + 1} <ArrowRight size={16} /></>
                ) : (
                  <>Complete & Confirm Reservation <CheckCircle2 size={16} /></>
                )}
              </button>
            </div>

          </form>

          {/* LIVE SUMMARY SIDEBAR */}
          <div className={styles.sidebarSummary}>
            <div className={styles.summaryHeader}>
              <span>Reservation Summary</span>
              <Sparkles size={16} style={{ color: 'var(--primary)' }} />
            </div>

            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Selected Service</span>
              <span className={styles.summaryVal}>{activeTariff.name}</span>
            </div>

            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Vehicle Fleet</span>
              <span className={styles.summaryVal}>{fleetVehicle}</span>
            </div>

            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Date & Time</span>
              <span className={styles.summaryVal}>{pickupDate || 'Tomorrow'} at {pickupTime}</span>
            </div>

            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Passengers / Luggage</span>
              <span className={styles.summaryVal}>{paxCount} Pax / {luggageCount} Bags</span>
            </div>

            {childSeatRequired && (
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>Child Safety Seat</span>
                <span className={styles.summaryVal}>+50 DHS</span>
              </div>
            )}

            {/* PRICE CARD WITH SMART PROTECTION */}
            <div className={styles.priceCard}>
              <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: 1, fontWeight: 700 }}>
                {isCustomAddress ? 'Estimated Base Rate' : 'Guaranteed Fixed Total'}
              </span>
              
              {isCustomAddress ? (
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffc107', margin: '0.5rem 0' }}>
                  Quote Pending
                </div>
              ) : (
                <div className={styles.totalPrice}>
                  {totalPriceDHS} DHS
                </div>
              )}

              <div className={styles.eurPrice}>
                {isCustomAddress ? 'Dispatch quote via WhatsApp' : `~ ${totalPriceEUR} EUR (€)`}
              </div>
            </div>

            {/* LUXURY INCLUDED PERKS */}
            <div className={styles.perksList}>
              <div className={styles.perkItem}>
                <ShieldCheck size={16} className={styles.perkIcon} />
                <span>100% Free Cancellation up to 24 hours</span>
              </div>
              <div className={styles.perkItem}>
                <Clock size={16} className={styles.perkIcon} />
                <span>60 Minutes Free Wait Time at Airports</span>
              </div>
              <div className={styles.perkItem}>
                <Plane size={16} className={styles.perkIcon} />
                <span>Live Flight Radar Tracking Included</span>
              </div>
              <div className={styles.perkItem}>
                <CheckCircle2 size={16} className={styles.perkIcon} />
                <span>Professional English & French Speaking Driver</span>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* INSTANT CONFIRMATION GLASS MODAL */}
      {isModalOpen && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalBox}>
            <div className={styles.modalIcon}>
              <CheckCircle2 size={36} />
            </div>

            <h3 className={styles.modalTitle}>Reservation Confirmed!</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '1rem' }}>
              {isCustomAddress 
                ? 'Your custom route request has been received. Our dispatcher will send your exact fare quote on WhatsApp.' 
                : 'Your booking request has been received. Our dispatcher will assign your executive vehicle shortly.'}
            </p>

            <div className={styles.refCode}>
              Reference: {bookingRef}
            </div>

            <button 
              type="button" 
              className={styles.whatsappModalBtn}
              onClick={handleWhatsAppSend}
            >
              <MessageSquare size={20} /> Instant Confirm via WhatsApp Dispatch
            </button>

            <button 
              type="button"
              className={styles.btnSecondary}
              style={{ width: '100%' }}
              onClick={() => setIsModalOpen(false)}
            >
              Close Window
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default function BookingPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div style={{ textAlign: 'center', padding: '6rem', color: '#fff' }}>Loading Reservation Form...</div>}>
        <BookingContent />
      </Suspense>
      <Footer />
    </>
  );
}
