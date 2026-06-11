import type { SavedReminder } from '../types';
import { toDate } from './dateHelpers';

export function scheduleReminder(reminder: SavedReminder): boolean {
  if (!('Notification' in window)) return false;

  const target = toDate(reminder.date);
  const notifyDate = new Date(target);
  notifyDate.setDate(notifyDate.getDate() - reminder.daysBefore);

  const msUntil = notifyDate.getTime() - Date.now();
  if (msUntil <= 0 || msUntil > 7 * 24 * 60 * 60 * 1000) return false;

  window.setTimeout(async () => {
    if (Notification.permission === 'granted') {
      new Notification(reminder.title, {
        body: `Coming up in ${reminder.daysBefore} days`,
      });
    }
  }, msUntil);

  return true;
}

export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) return false;
  if (Notification.permission === 'granted') return true;
  if (Notification.permission === 'denied') return false;
  const result = await Notification.requestPermission();
  return result === 'granted';
}
