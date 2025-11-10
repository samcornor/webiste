import { format, parseISO } from 'date-fns';

/**
 * Date formatting utilities
 */

export function formatDate(date: string | Date, formatString = 'MMMM d, yyyy'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatString);
}

export function formatTime(time: string): string {
  return time;
}

export function generateTimeSlots(): string[] {
  const slots: string[] = [];
  const startHour = 9;
  const endHour = 17;

  for (let hour = startHour; hour < endHour; hour++) {
    slots.push(`${hour}:00 AM`);
    slots.push(`${hour}:30 AM`);
  }

  return slots.map((slot) => {
    const [time] = slot.split(' ');
    const [hour] = time.split(':');
    const hourNum = parseInt(hour);

    if (hourNum >= 12) {
      return slot.replace('AM', 'PM').replace(hour, hourNum === 12 ? '12' : String(hourNum - 12));
    }

    return slot;
  });
}

export function isWeekday(date: Date): boolean {
  const day = date.getDay();
  return day !== 0 && day !== 6;
}

export function isPastDate(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}
