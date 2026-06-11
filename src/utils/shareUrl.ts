import type { AnniversaryType, AppMode, DateParts } from '../types';
import { isValidDateParts } from './dateHelpers';

export interface ShareState {
  mode: AppMode;
  dob: DateParts;
  dobB?: DateParts;
  target: DateParts;
  personAName?: string;
  personBName?: string;
  eventName?: string;
  eventType?: AnniversaryType;
  retirementAge?: number;
}

function parseDate(value: string | null): DateParts | null {
  if (!value) return null;
  const match = value.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (!match) return null;

  const parts: DateParts = {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
  };

  return isValidDateParts(parts) ? parts : null;
}

function parseMode(value: string | null): AppMode {
  if (value === 'compare') return 'compare';
  if (value === 'anniversary') return 'anniversary';
  return 'single';
}

export function buildShareUrl(state: ShareState): string {
  const url = new URL(window.location.href);
  url.search = '';

  url.searchParams.set('mode', state.mode);
  url.searchParams.set('dob', `${state.dob.year}-${state.dob.month}-${state.dob.day}`);
  url.searchParams.set(
    'target',
    `${state.target.year}-${state.target.month}-${state.target.day}`,
  );

  if (state.mode === 'compare' && state.dobB) {
    url.searchParams.set('dobB', `${state.dobB.year}-${state.dobB.month}-${state.dobB.day}`);
    if (state.personAName) url.searchParams.set('nameA', state.personAName);
    if (state.personBName) url.searchParams.set('nameB', state.personBName);
  }

  if (state.mode === 'anniversary') {
    if (state.eventName) url.searchParams.set('event', state.eventName);
    if (state.eventType) url.searchParams.set('eventType', state.eventType);
  }

  if (state.retirementAge) {
    url.searchParams.set('retire', String(state.retirementAge));
  }

  return url.toString();
}

export function parseShareUrl(search: string): Partial<ShareState> | null {
  const params = new URLSearchParams(search);
  const mode = parseMode(params.get('mode'));
  const dob = parseDate(params.get('dob'));
  const target = parseDate(params.get('target'));

  if (!dob || !target) return null;

  const state: Partial<ShareState> = { mode, dob, target };

  if (mode === 'compare') {
    const dobB = parseDate(params.get('dobB'));
    if (!dobB) return null;
    state.dobB = dobB;
    state.personAName = params.get('nameA') ?? undefined;
    state.personBName = params.get('nameB') ?? undefined;
  }

  if (mode === 'anniversary') {
    state.eventName = params.get('event') ?? undefined;
    const eventType = params.get('eventType');
    if (eventType === 'wedding' || eventType === 'work' || eventType === 'custom') {
      state.eventType = eventType;
    }
  }

  const retire = params.get('retire');
  if (retire) state.retirementAge = Number(retire);

  return state;
}
