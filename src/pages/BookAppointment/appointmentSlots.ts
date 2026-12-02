export type DayPeriod = 'Morning' | 'Noon' | 'Afternoon' | 'Evening';

export interface AppointmentSlot {
  /** Stable id, e.g. `2026-12-22T08:00`. */
  id: string;
  /** Display label, e.g. `8:00 AM`. */
  label: string;
}

export interface AppointmentPeriod {
  period: DayPeriod;
  slots: AppointmentSlot[];
}

export interface AppointmentDay {
  /** ISO date, e.g. `2026-12-22`. */
  date: string;
  /** Display label, e.g. `Tuesday 22 December`. */
  label: string;
  periods: AppointmentPeriod[];
}

/** Figma: 10-minute slots from 8:00 AM, 20 per period (5 rows × 4 chips). */
const FIRST_SLOT_MINUTES = 8 * 60;
const SLOT_STEP_MINUTES = 10;
const SLOTS_PER_PERIOD = 20;
const PERIODS: DayPeriod[] = ['Morning', 'Noon', 'Afternoon', 'Evening'];

const pad = (n: number) => String(n).padStart(2, '0');

function formatTime(minutes: number): string {
  const h24 = Math.floor(minutes / 60);
  const h12 = h24 % 12 || 12;
  return `${h12}:${pad(minutes % 60)} ${h24 < 12 ? 'AM' : 'PM'}`;
}

function formatDay(date: Date): string {
  const weekday = date.toLocaleDateString('en-GB', { weekday: 'long' });
  const month = date.toLocaleDateString('en-GB', { month: 'long' });
  return `${weekday} ${date.getDate()} ${month}`;
}

/** Mock availability: `count` consecutive days starting at `start`, all slots free. */
export function buildAppointmentDays(start: Date, count: number): AppointmentDay[] {
  return Array.from({ length: count }, (_, dayIndex) => {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + dayIndex);
    const iso = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
    return {
      date: iso,
      label: formatDay(date),
      periods: PERIODS.map((period, periodIndex) => ({
        period,
        slots: Array.from({ length: SLOTS_PER_PERIOD }, (_, slotIndex) => {
          const minutes =
            FIRST_SLOT_MINUTES + (periodIndex * SLOTS_PER_PERIOD + slotIndex) * SLOT_STEP_MINUTES;
          return {
            id: `${iso}T${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`,
            label: formatTime(minutes),
          };
        }),
      })),
    };
  });
}
