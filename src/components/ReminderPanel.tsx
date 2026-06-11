import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { DateParts, SavedReminder } from '../types';
import { requestNotificationPermission, scheduleReminder } from '../utils/reminders';

interface ReminderPanelProps {
  defaultDate: DateParts;
  defaultTitle: string;
}

export function ReminderPanel({ defaultDate, defaultTitle }: ReminderPanelProps) {
  const { t } = useLanguage();
  const [reminders, setReminders] = useLocalStorage<SavedReminder[]>('age-calc-reminders', []);
  const [status, setStatus] = useState<string | null>(null);

  const addReminder = async () => {
    const granted = await requestNotificationPermission();
    if (!granted) {
      setStatus(t('enableNotifications'));
      return;
    }

    const reminder: SavedReminder = {
      id: crypto.randomUUID(),
      title: defaultTitle,
      date: defaultDate,
      daysBefore: 7,
    };

    scheduleReminder(reminder);
    setReminders((prev) => [reminder, ...prev].slice(0, 10));
    setStatus(t('reminderSet'));
  };

  return (
    <section className="insight-panel premium-card">
      <h3>🔔 {t('remindersTitle')}</h3>
      <button type="button" className="secondary-btn" onClick={addReminder}>
        {t('remindBefore')}
      </button>
      {status && <p className="insight-disclaimer">{status}</p>}
      {reminders.length > 0 && (
        <ul className="insight-list">
          {reminders.slice(0, 3).map((r) => (
            <li key={r.id}>{r.title}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
