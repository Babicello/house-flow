import { useMemo, useState } from 'react';
import { AppFooter, AppHeader, AppHero, Button } from '../../components';
import { buildAppointmentDays } from './appointmentSlots';
import { AppointmentsDialog, type SelectedAppointment } from './AppointmentsDialog';
import styles from './BookAppointment.module.css';

/** Figma shows Tuesday 22 – Friday 25 December. */
const FIRST_DAY = new Date(2026, 11, 22);
const DAY_COUNT = 4;

export interface BookAppointmentProps {
  onBack?: () => void;
}

/** Demo page hosting the "Available appointments" modal (open on load). */
export function BookAppointment({ onBack }: BookAppointmentProps) {
  const days = useMemo(() => buildAppointmentDays(FIRST_DAY, DAY_COUNT), []);
  const [open, setOpen] = useState(true);
  const [selection, setSelection] = useState<SelectedAppointment>();

  return (
    <div className={styles.page}>
      <AppHeader userInitials="PT" userName="Patient" />

      <main className={styles.card}>
        <div className={styles.backRow}>
          <Button variant="secondary" size="small" icon="arrow-left" onClick={onBack}>
            All examples
          </Button>
        </div>
        <AppHero
          heading="Book an appointment"
          subheadline={selection ? `${selection.day.label}, ${selection.slot.label}` : 'No time selected yet'}
        />
        <div className={styles.actions}>
          <Button variant="primary" size="large" fullWidth onClick={() => setOpen(true)}>
            {selection ? 'Change time' : 'Choose a time'}
          </Button>
        </div>
      </main>

      <AppFooter />

      <AppointmentsDialog
        open={open}
        days={days}
        initialSlotId={selection?.slot.id}
        onClose={() => setOpen(false)}
        onContinue={setSelection}
      />
    </div>
  );
}
