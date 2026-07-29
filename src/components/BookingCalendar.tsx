'use client';

import React from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import styles from './BookingCalendar.module.css';

interface BookingCalendarProps {
  selectedDate: Date | undefined;
  onSelect: (date: Date | undefined) => void;
}

export function BookingCalendar({ selectedDate, onSelect }: BookingCalendarProps) {
  return (
    <div className={styles.calendarContainer}>
      <DayPicker 
        mode="single" 
        selected={selectedDate} 
        onSelect={onSelect}
        disabled={{ before: new Date() }} // Disable past dates
      />
    </div>
  );
}
