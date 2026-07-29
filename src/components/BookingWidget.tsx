'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Calendar as CalendarIcon, Users, Plane, Map, Compass, Plus, Minus, Check, Edit3, Sparkles } from 'lucide-react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { format, addDays } from 'date-fns';
import styles from './BookingWidget.module.css';

type Tab = 'transfers' | 'excursions' | 'tours';

interface OptionItem {
  label: string;
  serviceId: string;
  isCustom?: boolean;
}

const transferPickups = ['Marrakech Airport (RAK)', 'Casablanca Airport (CMN)', 'Agadir Airport (AGA)'];
const transferDropoffs: Record<string, OptionItem[]> = {
  'Marrakech Airport (RAK)': [
    { label: 'Marrakech Medina / Hotel', serviceId: 'arrivee-depart' },
    { label: 'Gueliz / Palmeraie', serviceId: 'arrivee-depart' },
    { label: 'Essaouira Coast', serviceId: 'excursion-essaouira' },
    { label: 'Agadir Resort', serviceId: 'transfert-agadir' },
    { label: 'Rabat City', serviceId: 'transfert-rabat' },
    { label: 'Custom Address / Riad Name', serviceId: 'arrivee-depart', isCustom: true },
  ],
  'Casablanca Airport (CMN)': [
    { label: 'Marrakech City', serviceId: 'casa-aeroport' },
    { label: 'Casablanca Centre', serviceId: 'casa-centre-ville' },
    { label: 'Custom Address / Riad Name', serviceId: 'casa-aeroport', isCustom: true },
  ],
  'Agadir Airport (AGA)': [
    { label: 'Agadir Taghazoute', serviceId: 'agadir-taghazoute' },
    { label: 'Marrakech City', serviceId: 'transfert-agadir' },
    { label: 'Custom Address / Riad Name', serviceId: 'transfert-agadir', isCustom: true },
  ]
};

const excursionOptions: OptionItem[] = [
  { label: 'Excursion Ourika Valley', serviceId: 'excursion-ourika' },
  { label: 'Excursion Essaouira Coast', serviceId: 'excursion-essaouira' },
  { label: 'Excursion Ouzoud Waterfalls', serviceId: 'excursion-ouzoud' },
  { label: 'Excursion Ouarzazate Kasbahs', serviceId: 'excursion-ouarzazate' },
  { label: 'Agafay Desert ½ Day', serviceId: 'agafay-demi' },
  { label: 'Excursion Imlil Mountains', serviceId: 'excursion-imlil' },
  { label: 'Custom Excursion Destination', serviceId: 'mise-a-dispo', isCustom: true },
];

const tourOptions: OptionItem[] = [
  { label: 'Marrakech Tour (½ Day)', serviceId: 'visite-ville-demi' },
  { label: 'Marrakech Tour (Full Day)', serviceId: 'visite-ville-journee' },
  { label: 'Merzouga 3-Day Sahara Tour', serviceId: 'merzouga-3-jrs' },
  { label: 'Custom Private Tour Itinerary', serviceId: 'mise-a-dispo', isCustom: true },
];

export const BookingWidget = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('transfers');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Dynamic States
  const [pickup, setPickup] = useState('Marrakech Airport (RAK)');
  const [dropoff, setDropoff] = useState<OptionItem>({ label: 'Marrakech Medina / Hotel', serviceId: 'arrivee-depart' });
  const [customLocationText, setCustomLocationText] = useState('');
  
  const [selectedExcursion, setSelectedExcursion] = useState<OptionItem>(excursionOptions[0]);
  const [selectedTour, setSelectedTour] = useState<OptionItem>(tourOptions[0]);
  
  // Real Date Picker State (Default: Tomorrow)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(addDays(new Date(), 1));
  
  // Passenger Count State - Default is 1
  const [paxCount, setPaxCount] = useState<number>(1);

  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const handleSearch = () => {
    let targetServiceId = 'arrivee-depart';
    if (activeTab === 'transfers') {
      targetServiceId = dropoff.serviceId;
    } else if (activeTab === 'excursions') {
      targetServiceId = selectedExcursion.serviceId;
    } else if (activeTab === 'tours') {
      targetServiceId = selectedTour.serviceId;
    }

    const dateStr = selectedDate ? selectedDate.toISOString() : '';
    const customParam = customLocationText ? `&customAddress=${encodeURIComponent(customLocationText)}` : '';
    router.push(`/booking?service=${encodeURIComponent(targetServiceId)}&pax=${paxCount}&date=${encodeURIComponent(dateStr)}${customParam}`);
  };

  // Formatted date text
  const displayDateText = selectedDate ? format(selectedDate, 'EEE, MMM d') : 'Select Date';

  return (
    <div className={`booking-bar ${styles.bookingBarWrapper}`}>
      <div className={styles.bookingBar} ref={wrapperRef}>
        
        {/* AIRBNB-STYLE PRO TABS WITH LUCIDE SVG ICONS */}
        <div className={styles.widgetTabs}>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'transfers' ? styles.active : ''}`}
            onClick={() => { setActiveTab('transfers'); setOpenDropdown(null); }}
          >
            <Plane size={16} /> Airport Transfers
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'excursions' ? styles.active : ''}`}
            onClick={() => { setActiveTab('excursions'); setOpenDropdown(null); }}
          >
            <Compass size={16} /> Excursions
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'tours' ? styles.active : ''}`}
            onClick={() => { setActiveTab('tours'); setOpenDropdown(null); }}
          >
            <Map size={16} /> City Tours
          </button>
        </div>

        {/* AIRBNB-STYLE SEGMENTED FIELDS */}
        <div className={styles.widgetFields}>
          
          {activeTab === 'transfers' && (
            <>
              {/* Pick-up */}
              <div className={`${styles.bbItem} ${openDropdown === 'pickup' ? styles.activeItem : ''}`} onClick={() => toggleDropdown('pickup')}>
                <div className={styles.bbContent}>
                  <span className={styles.bbLabel}>Pick-up</span>
                  <div className={styles.bbValueWrapper}>
                    <span className={styles.bbValue}>{pickup}</span>
                    <MapPin className={styles.icon} size={16} />
                  </div>
                </div>
                {openDropdown === 'pickup' && (
                  <div className={styles.dropdownMenu}>
                    {transferPickups.map((p) => (
                      <div 
                        key={p} 
                        className={styles.dropdownItem} 
                        onClick={(e) => { 
                          e.stopPropagation(); 
                          setPickup(p); 
                          const available = transferDropoffs[p] || transferDropoffs['Marrakech Airport (RAK)'];
                          setDropoff(available[0]);
                          setOpenDropdown(null); 
                        }}
                      >
                        {p} {pickup === p && <Check size={14} style={{ marginLeft: 'auto', color: 'var(--primary)' }} />}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className={styles.bbDivider}></div>

              {/* Drop-off (With Custom Location Support) */}
              <div className={`${styles.bbItem} ${openDropdown === 'dropoff' ? styles.activeItem : ''}`} onClick={() => toggleDropdown('dropoff')}>
                <div className={styles.bbContent}>
                  <span className={styles.bbLabel}>Drop-off</span>
                  <div className={styles.bbValueWrapper}>
                    <span className={styles.bbValue}>
                      {customLocationText || dropoff.label}
                    </span>
                    <MapPin className={styles.icon} size={16} />
                  </div>
                </div>
                {openDropdown === 'dropoff' && (
                  <div className={styles.dropdownMenu} onClick={(e) => e.stopPropagation()}>
                    {(transferDropoffs[pickup] || transferDropoffs['Marrakech Airport (RAK)']).map((d) => (
                      <div 
                        key={d.label} 
                        className={styles.dropdownItem} 
                        onClick={() => { 
                          setDropoff(d); 
                          if (!d.isCustom) {
                            setCustomLocationText('');
                            setOpenDropdown(null); 
                          }
                        }}
                      >
                        {d.isCustom ? <Edit3 size={14} style={{ marginRight: 6, color: 'var(--primary)' }} /> : null}
                        {d.label} {dropoff.label === d.label && !customLocationText && <Check size={14} style={{ marginLeft: 'auto', color: 'var(--primary)' }} />}
                      </div>
                    ))}

                    {/* Custom Address Input Box */}
                    {dropoff.isCustom && (
                      <div className={styles.customInputContainer}>
                        <label className={styles.customInputLabel}>Type Riad Name or Address:</label>
                        <div className={styles.customInputRow}>
                          <Edit3 size={16} className={styles.customIcon} />
                          <input 
                            type="text" 
                            placeholder="e.g. Riad Yasmine, Marrakech"
                            value={customLocationText}
                            onChange={(e) => setCustomLocationText(e.target.value)}
                            className={styles.customAddressInput}
                            autoFocus
                          />
                        </div>
                        <button 
                          type="button"
                          className={styles.customConfirmBtn}
                          onClick={() => setOpenDropdown(null)}
                        >
                          Confirm Location
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'excursions' && (
            <div className={`${styles.bbItem} ${openDropdown === 'excursion' ? styles.activeItem : ''}`} onClick={() => toggleDropdown('excursion')}>
              <div className={styles.bbContent}>
                <span className={styles.bbLabel}>Select Excursion</span>
                <div className={styles.bbValueWrapper}>
                  <span className={styles.bbValue}>{customLocationText || selectedExcursion.label}</span>
                  <Compass className={styles.icon} size={16} />
                </div>
              </div>
              {openDropdown === 'excursion' && (
                <div className={styles.dropdownMenu} onClick={(e) => e.stopPropagation()}>
                  {excursionOptions.map((ex) => (
                    <div 
                      key={ex.label} 
                      className={styles.dropdownItem} 
                      onClick={() => { 
                        setSelectedExcursion(ex); 
                        if (!ex.isCustom) {
                          setCustomLocationText('');
                          setOpenDropdown(null); 
                        }
                      }}
                    >
                      {ex.isCustom ? <Edit3 size={14} style={{ marginRight: 6, color: 'var(--primary)' }} /> : null}
                      {ex.label}
                    </div>
                  ))}
                  {selectedExcursion.isCustom && (
                    <div className={styles.customInputContainer}>
                      <label className={styles.customInputLabel}>Custom Destination:</label>
                      <div className={styles.customInputRow}>
                        <Edit3 size={16} className={styles.customIcon} />
                        <input 
                          type="text" 
                          placeholder="e.g. Bin El Ouidane Lake"
                          value={customLocationText}
                          onChange={(e) => setCustomLocationText(e.target.value)}
                          className={styles.customAddressInput}
                          autoFocus
                        />
                      </div>
                      <button 
                        type="button"
                        className={styles.customConfirmBtn}
                        onClick={() => setOpenDropdown(null)}
                      >
                        Confirm Destination
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'tours' && (
            <div className={`${styles.bbItem} ${openDropdown === 'tour' ? styles.activeItem : ''}`} onClick={() => toggleDropdown('tour')}>
              <div className={styles.bbContent}>
                <span className={styles.bbLabel}>Select Tour</span>
                <div className={styles.bbValueWrapper}>
                  <span className={styles.bbValue}>{customLocationText || selectedTour.label}</span>
                  <Map className={styles.icon} size={16} />
                </div>
              </div>
              {openDropdown === 'tour' && (
                <div className={styles.dropdownMenu} onClick={(e) => e.stopPropagation()}>
                  {tourOptions.map((t) => (
                    <div 
                      key={t.label} 
                      className={styles.dropdownItem} 
                      onClick={() => { 
                        setSelectedTour(t); 
                        if (!t.isCustom) {
                          setCustomLocationText('');
                          setOpenDropdown(null); 
                        }
                      }}
                    >
                      {t.isCustom ? <Edit3 size={14} style={{ marginRight: 6, color: 'var(--primary)' }} /> : null}
                      {t.label}
                    </div>
                  ))}
                  {selectedTour.isCustom && (
                    <div className={styles.customInputContainer}>
                      <label className={styles.customInputLabel}>Custom Itinerary:</label>
                      <div className={styles.customInputRow}>
                        <Edit3 size={16} className={styles.customIcon} />
                        <input 
                          type="text" 
                          placeholder="e.g. Chefchaouen & Fes 4-Day"
                          value={customLocationText}
                          onChange={(e) => setCustomLocationText(e.target.value)}
                          className={styles.customAddressInput}
                          autoFocus
                        />
                      </div>
                      <button 
                        type="button"
                        className={styles.customConfirmBtn}
                        onClick={() => setOpenDropdown(null)}
                      >
                        Confirm Itinerary
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <div className={styles.bbDivider}></div>

          {/* AIRBNB-STYLE CUSTOM CALENDAR DATE PICKER */}
          <div className={`${styles.bbItem} ${openDropdown === 'date' ? styles.activeItem : ''}`} onClick={() => toggleDropdown('date')}>
            <div className={styles.bbContent}>
              <span className={styles.bbLabel}>Date</span>
              <div className={styles.bbValueWrapper}>
                <span className={styles.bbValue}>{displayDateText}</span>
                <CalendarIcon className={styles.icon} size={16} />
              </div>
            </div>
            
            {openDropdown === 'date' && (
              <div 
                className={styles.datePickerMenu}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Preset Shortcuts */}
                <div className={styles.datePresetRow}>
                  <button 
                    type="button"
                    className={styles.datePresetBtn}
                    onClick={() => { setSelectedDate(new Date()); setOpenDropdown(null); }}
                  >
                    Today
                  </button>
                  <button 
                    type="button"
                    className={styles.datePresetBtn}
                    onClick={() => { setSelectedDate(addDays(new Date(), 1)); setOpenDropdown(null); }}
                  >
                    Tomorrow
                  </button>
                  <button 
                    type="button"
                    className={styles.datePresetBtn}
                    onClick={() => { setSelectedDate(addDays(new Date(), 3)); setOpenDropdown(null); }}
                  >
                    In 3 Days
                  </button>
                  <button 
                    type="button"
                    className={styles.datePresetBtn}
                    onClick={() => { setSelectedDate(addDays(new Date(), 7)); setOpenDropdown(null); }}
                  >
                    Next Week
                  </button>
                </div>

                {/* DayPicker Calendar Component */}
                <div className={styles.calendarContainer}>
                  <DayPicker 
                    mode="single"
                    selected={selectedDate}
                    onSelect={(d) => {
                      if (d) {
                        setSelectedDate(d);
                        setOpenDropdown(null);
                      }
                    }}
                    disabled={{ before: new Date() }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className={styles.bbDivider}></div>

          {/* AIRBNB-STYLE PASSENGERS COUNTER */}
          <div className={`${styles.bbItem} ${openDropdown === 'pax' ? styles.activeItem : ''}`} onClick={() => toggleDropdown('pax')}>
            <div className={styles.bbContent}>
              <span className={styles.bbLabel}>Passengers</span>
              <div className={styles.bbValueWrapper}>
                <span className={styles.bbValue}>
                  {paxCount} {paxCount === 1 ? 'Passenger' : 'Passengers'}
                </span>
                <Users className={styles.icon} size={16} />
              </div>
            </div>
            
            {openDropdown === 'pax' && (
              <div 
                className={styles.paxCounterMenu} 
                onClick={(e) => e.stopPropagation()}
              >
                <div className={styles.counterHeader}>Select Passenger Count</div>
                <div className={styles.counterRow}>
                  <button 
                    type="button"
                    className={styles.counterBtn} 
                    onClick={() => setPaxCount(prev => Math.max(1, prev - 1))}
                    disabled={paxCount <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <input 
                    type="number" 
                    min="1" 
                    value={paxCount} 
                    onChange={(e) => setPaxCount(Math.max(1, parseInt(e.target.value) || 1))}
                    className={styles.paxInput}
                  />
                  <button 
                    type="button"
                    className={styles.counterBtn} 
                    onClick={() => setPaxCount(prev => prev + 1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* Quick Add Buttons */}
                <div className={styles.quickAddRow}>
                  <button type="button" className={styles.quickBtn} onClick={() => setPaxCount(4)}>4 Pax</button>
                  <button type="button" className={styles.quickBtn} onClick={() => setPaxCount(8)}>8 Pax</button>
                  <button type="button" className={styles.quickBtn} onClick={() => setPaxCount(15)}>15 Pax</button>
                  <button type="button" className={styles.quickBtn} onClick={() => setPaxCount(30)}>30+ Pax</button>
                </div>

                <div className={styles.paxBadge}>
                  {paxCount <= 4 && 'Standard Vehicle (1-4 Passengers)'}
                  {paxCount >= 5 && paxCount <= 8 && 'Executive Minivan (5-8 Passengers)'}
                  {paxCount > 8 && <><Sparkles size={12} style={{ display: 'inline', marginRight: 4 }} /> VIP Group Fleet & Logistics (Multiple Vehicles)</>}
                </div>
              </div>
            )}
          </div>

          {/* AIRBNB-STYLE PRIMARY SEARCH BUTTON */}
          <button 
            className={styles.exploreBtn} 
            onClick={handleSearch}
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
};
