import { useEffect, useState } from 'react';
import { Button, Chip, Modal, ModalFooter } from '../../components';
import { cx } from '../../lib/cx';
import type { AppointmentDay, AppointmentSlot } from './appointmentSlots';
import styles from './AppointmentsDialog.module.css';

export interface SelectedAppointment {
  day: AppointmentDay;
  slot: AppointmentSlot;
}

export interface AppointmentsDialogProps {
  open: boolean;
  days: AppointmentDay[];
  /** Pre-selected slot id. */
  initialSlotId?: string;
  onClose: () => void;
  onContinue: (selection: SelectedAppointment) => void;
}

/**
 * "Available appointments" — Figma Modal (1980:20904).
 * The modal body scrolls through every day; each day label sticks to the top of the
 * body until the next day's label pushes it out.
 */
export function AppointmentsDialog({ open, days, initialSlotId, onClose, onContinue }: AppointmentsDialogProps) {
  const [slotId, setSlotId] = useState(initialSlotId);

  // Reset the draft each time the dialog opens.
  useEffect(() => {
    if (open) setSlotId(initialSlotId);
  }, [open, initialSlotId]);

  const selection = findSlot(days, slotId);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Available appointments"
      padding={false}
      className={styles.modal}
      footer={
        <ModalFooter>
          <Button
            variant="primary"
            size="large"
            disabled={!selection}
            onClick={() => {
              if (!selection) return;
              onContinue(selection);
              onClose();
            }}
          >
            Continue
          </Button>
        </ModalFooter>
      }
    >
      <div className={styles.days} role="radiogroup" aria-label="Available appointments">
        {days.map((day) => (
          <section key={day.date} className={styles.day} aria-labelledby={`day-${day.date}`}>
            <h3 id={`day-${day.date}`} className={cx(styles.dayLabel, 'type-label-m-strong')}>
              {day.label}
            </h3>
            {day.periods.map(({ period, slots }) => (
              <div key={period} className={styles.period} role="group" aria-label={`${day.label}, ${period}`}>
                <p className={cx(styles.periodLabel, 'type-label-s')} aria-hidden>
                  {period}
                </p>
                <div className={styles.slots}>
                  {slots.map((slot) => (
                    <Chip
                      key={slot.id}
                      label={slot.label}
                      selected={slot.id === slotId}
                      className={styles.slot}
                      onClick={() => setSlotId(slot.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </Modal>
  );
}

function findSlot(days: AppointmentDay[], slotId: string | undefined): SelectedAppointment | undefined {
  if (!slotId) return undefined;
  for (const day of days) {
    for (const { slots } of day.periods) {
      const slot = slots.find((s) => s.id === slotId);
      if (slot) return { day, slot };
    }
  }
  return undefined;
}
