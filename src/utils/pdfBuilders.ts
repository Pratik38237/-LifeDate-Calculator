import type { SectionId } from '../config/sections';
import type { Language } from '../i18n/translations';
import type { TranslationKey } from '../i18n/translations';
import type {
  AgeResult,
  AnniversaryType,
  CountryCode,
  DateParts,
  MultiComparisonResult,
  PersonEntry,
  PregnancyResult,
  PreciseAgeResult,
  SchoolAdmissionResult,
  TimeParts,
} from '../types';
import { getAchievements } from './achievements';
import { countBusinessDays } from './businessDays';
import { formatDateParts, formatNumber, getWeekday } from './dateHelpers';
import { getEligibility } from './eligibility';
import { countWeekdaysAndWeekends, getBirthFlower, getBirthstone, getGeneration, getLifeStats } from './funFacts';
import { formatMilestoneOffset, getMilestones } from './milestones';
import { getNakshatra } from './nakshatra';
import { formatRetirementSummary, type RetirementResult } from './retirement';
import type { PdfContent, PdfReport, PdfSection } from './enhancedPdf';
import { exportPdfReport } from './enhancedPdf';

type TFn = (key: TranslationKey) => string;

const ACCENTS: Record<SectionId, [number, number, number]> = {
  single: [30, 58, 95],
  compare: [147, 51, 234],
  anniversary: [236, 72, 153],
  pregnancy: [34, 197, 94],
  school: [245, 158, 11],
  embed: [99, 102, 241],
};

function pdfFilename(mode: SectionId): string {
  const date = new Date().toISOString().slice(0, 10);
  return `lifedate-${mode}-${date}.pdf`;
}

function kv(label: string, value: string): PdfContent {
  return { kind: 'kv', label, value };
}

function text(value: string, bold = false): PdfContent {
  return { kind: 'text', value, bold };
}

function ageSummary(b: AgeResult['breakdown'], t: TFn): PdfContent[] {
  return [
    kv(t('result'), `${b.years} ${t('years')} ${b.months} ${t('months')} ${b.days} ${t('days')}`),
    kv(`${t('or')} ${t('months')}`, `${b.totalMonths} ${t('months')} ${b.remainingDaysAfterMonths} ${t('days')}`),
    kv(`${t('or')} ${t('weeks')}`, `${b.totalWeeks} ${t('weeks')} ${b.remainingDaysAfterWeeks} ${t('days')}`),
    kv(`${t('or')} ${t('days')}`, formatNumber(b.totalDays)),
    kv(`${t('or')} ${t('hours')}`, formatNumber(b.totalHours)),
    kv(`${t('or')} ${t('minutes')}`, formatNumber(b.totalMinutes)),
    kv(`${t('or')} ${t('seconds')}`, formatNumber(b.totalSeconds)),
  ];
}

function buildBaseReport(
  mode: SectionId,
  sectionTitle: string,
  sectionSubtitle: string,
  t: TFn,
  introSection: PdfSection,
): Omit<PdfReport, 'filename'> {
  return {
    appTitle: t('appTitle'),
    sectionTitle,
    sectionSubtitle,
    generatedAt: new Date().toLocaleString(),
    generatedLabel: t('pdfGeneratedOn'),
    footerText: t('pdfFooter'),
    accentRgb: ACCENTS[mode],
    sections: [
      {
        title: t('pdfAboutReport'),
        intro: t('pdfReportIntro'),
        content: [text(sectionSubtitle)],
      },
      introSection,
    ],
  };
}

function downloadReport(mode: SectionId, partial: Omit<PdfReport, 'filename'>, extraSections: PdfSection[]) {
  exportPdfReport({
    ...partial,
    sections: [...partial.sections, ...extraSections],
    filename: pdfFilename(mode),
  });
}

export function downloadSingleAgePdf(options: {
  t: TFn;
  language: Language;
  result: PreciseAgeResult;
  retirement: RetirementResult | null;
  retirementAge: number;
  country: CountryCode;
  dobTime?: TimeParts;
  targetTime?: TimeParts;
  useTimeOfBirth: boolean;
}) {
  const { t, language, result, retirement, country, dobTime, targetTime, useTimeOfBirth } = options;
  const { breakdown: b } = result;

  const inputs: PdfContent[] = [
    kv(t('dob'), formatDateParts(result.dob, language)),
    kv(t('ageAt'), formatDateParts(result.target, language)),
  ];

  if (useTimeOfBirth && dobTime) {
    inputs.push(kv(t('timeAt'), `${String(dobTime.hour).padStart(2, '0')}:${String(dobTime.minute).padStart(2, '0')}`));
  }
  if (useTimeOfBirth && targetTime) {
    inputs.push(kv(`${t('ageAt')} — ${t('timeAt')}`, `${String(targetTime.hour).padStart(2, '0')}:${String(targetTime.minute).padStart(2, '0')}`));
  }

  const keyResults: PdfContent[] = [
    ...ageSummary(b, t),
    kv(t('pdfDecimalAge'), String(result.decimalYears)),
  ];

  const details: PdfContent[] = [
    kv(t('bornOn'), getWeekday(result.dob, language)),
    kv(t('targetDay'), getWeekday(result.target, language)),
    kv(t('westernZodiac'), result.westernZodiac),
    kv(t('chineseZodiac'), result.chineseZodiac),
    kv(
      t('nextBirthday'),
      result.nextBirthday.daysUntil === 0
        ? t('todayExclaim')
        : `${result.nextBirthday.daysUntil} ${t('days')} — ${t('turning')} ${result.nextBirthday.turningAge}`,
    ),
    kv(t('leapYearsLived'), String(b.leapYearsLived)),
  ];

  const milestones = getMilestones(result.dob, result.target);
  const milestoneLines = milestones
    .filter((m) => m.status === 'passed' || m.status === 'today')
    .slice(-12)
    .map((m) => text(`• ${m.label} — ${formatDateParts(m.date, language)} (${formatMilestoneOffset(m)})`));
  const upcoming = milestones
    .filter((m) => m.status === 'upcoming')
    .slice(0, 8)
    .map((m) => text(`• ${m.label} — ${formatDateParts(m.date, language)} (${formatMilestoneOffset(m)})`));

  const achievements = getAchievements(result)
    .filter((a) => a.unlocked)
    .map((a) => text(`• ${a.title}: ${a.description}`));

  const weekdayStats = countWeekdaysAndWeekends(result.dob, result.target);
  const lifeStats = getLifeStats(b.totalDays);
  const funFacts: PdfContent[] = [
    kv(t('generation'), getGeneration(result.dob.year)),
    kv(t('birthstone'), getBirthstone(result.dob.month)),
    kv(t('birthFlower'), getBirthFlower(result.dob.month)),
    kv(t('weekdaysLived'), String(weekdayStats.weekdays)),
    kv(t('weekendsLived'), String(weekdayStats.weekends)),
    kv(t('estHeartbeats'), formatNumber(lifeStats.heartbeats)),
    kv(t('estBreaths'), formatNumber(lifeStats.breaths)),
  ];

  const eligibility = getEligibility(b, country).map((rule) =>
    text(`• ${rule.label} (min ${rule.minAge}): ${rule.eligible ? t('eligible') : t('notEligible')}`),
  );

  const business = countBusinessDays(result.dob, result.target, country);
  const nakshatra = getNakshatra(result.dob);

  const extraSections: PdfSection[] = [
    { title: t('pdfKeyResults'), content: keyResults },
    { title: t('moreDetails'), content: details },
    {
      title: t('pdfMilestonesPassed'),
      content: milestoneLines.length > 0 ? milestoneLines : [text(t('pdfNoData'))],
    },
    {
      title: t('pdfMilestonesUpcoming'),
      content: upcoming.length > 0 ? upcoming : [text(t('pdfNoData'))],
    },
    {
      title: t('achievements'),
      content: achievements.length > 0 ? achievements : [text(t('pdfNoData'))],
    },
    { title: t('funFacts'), content: funFacts },
    {
      title: t('eligibilityTitle'),
      intro: `${t('eligibilityTitle')} (${country})`,
      content: eligibility,
    },
    {
      title: t('businessDaysTitle'),
      content: [
        kv(t('businessDaysLabel'), String(business.businessDays)),
        kv(t('publicHolidays'), String(business.holidays)),
      ],
    },
    {
      title: t('nakshatraRashi'),
      content: [kv(t('nakshatra'), nakshatra.nakshatra), kv(t('rashi'), nakshatra.rashi)],
    },
  ];

  if (retirement) {
    extraSections.splice(2, 0, {
      title: t('retirement'),
      content: [text(formatRetirementSummary(retirement), true)],
    });
  }

  const base = buildBaseReport('single', t('modeSingle'), t('sectionSingleDesc'), t, {
    title: t('pdfYourInputs'),
    content: inputs,
  });

  downloadReport('single', base, extraSections);
}

export function downloadComparePdf(options: {
  t: TFn;
  language: Language;
  people: PersonEntry[];
  comparison: MultiComparisonResult;
}) {
  const { t, language, people, comparison } = options;

  const inputs: PdfContent[] = [
    kv(t('compareOn'), formatDateParts(comparison.target, language)),
    kv(t('familyCompare'), String(people.length)),
  ];

  const personRows = comparison.people.map((person, index) => [
    people[index].name,
    formatDateParts(person.dob, language),
    `${person.breakdown.years}y ${person.breakdown.months}m ${person.breakdown.days}d`,
    `${formatNumber(person.breakdown.totalDays)} ${t('days')}`,
  ]);

  const gapLines =
    comparison.gaps.length > 0
      ? comparison.gaps.map(
          (g) =>
            text(
              `• ${people[g.olderIndex].name} is ${g.gap.years}y ${g.gap.months}m ${g.gap.days}d older than ${people[g.youngerIndex].name}`,
            ),
        )
      : [text(t('pdfNoData'))];

  const base = buildBaseReport('compare', t('modeCompare'), t('sectionCompareDesc'), t, {
    title: t('pdfYourInputs'),
    content: inputs,
  });

  downloadReport('compare', base, [
    {
      title: t('pdfPersonDetails'),
      content: [
        {
          kind: 'table',
          columns: [t('pdfColumnName'), t('dob'), t('result'), t('days')],
          rows: personRows,
        },
      ],
    },
    { title: t('ageGaps'), content: gapLines },
  ]);
}

export function downloadAnniversaryPdf(options: {
  t: TFn;
  language: Language;
  eventName: string;
  eventType: AnniversaryType;
  result: AgeResult;
}) {
  const { t, language, eventName, eventType, result } = options;
  const typeLabel =
    eventType === 'wedding' ? t('typeWedding') : eventType === 'work' ? t('typeWork') : t('typeCustom');

  const base = buildBaseReport('anniversary', t('modeAnniversary'), t('sectionAnniversaryDesc'), t, {
    title: t('pdfYourInputs'),
    content: [
      kv(t('eventName'), eventName),
      kv(t('eventType'), typeLabel),
      kv(t('eventDate'), formatDateParts(result.dob, language)),
      kv(t('anniversaryOn'), formatDateParts(result.target, language)),
    ],
  });

  downloadReport('anniversary', base, [
    {
      title: t('anniversaryResult'),
      content: [
        ...ageSummary(result.breakdown, t),
        kv(t('sinceEvent'), `${formatDateParts(result.dob, language)} ${t('to')} ${formatDateParts(result.target, language)}`),
        kv(t('bornOn'), getWeekday(result.dob, language)),
        kv(t('targetDay'), getWeekday(result.target, language)),
        kv(t('westernZodiac'), result.westernZodiac),
        kv(t('chineseZodiac'), result.chineseZodiac),
      ],
    },
  ]);
}

export function downloadPregnancyPdf(options: {
  t: TFn;
  language: Language;
  lmp: DateParts;
  asOf: DateParts;
  result: PregnancyResult;
}) {
  const { t, language, lmp, asOf, result } = options;

  const base = buildBaseReport('pregnancy', t('modePregnancy'), t('sectionPregnancyDesc'), t, {
    title: t('pdfYourInputs'),
    content: [
      kv(t('lmp'), formatDateParts(lmp, language)),
      kv(t('asOfDate'), formatDateParts(asOf, language)),
    ],
  });

  downloadReport('pregnancy', base, [
    {
      title: t('pdfKeyResults'),
      content: [
        kv(t('gestationalAge'), `${result.weeks} ${t('weeks')} ${result.days} ${t('days')}`),
        kv(t('trimester'), `${t('trimester')} ${result.trimester}`),
        kv(t('dueDateLabel'), formatDateParts(result.dueDate, language)),
        kv(t('untilDueDate'), `${result.daysRemaining} ${t('days')}`),
        kv(t('currentStage'), `${t('trimester')} ${result.trimester}`),
      ],
    },
  ]);
}

export function downloadSchoolPdf(options: {
  t: TFn;
  language: Language;
  dob: DateParts;
  admissionYear: number;
  result: SchoolAdmissionResult;
}) {
  const { t, language, dob, admissionYear, result } = options;

  const ageLabel = result.dobAfterCutoff
    ? t('dobAfterCutoff')
    : `${result.ageOnCutoff.years} ${t('years')} ${result.ageOnCutoff.months} ${t('months')} ${result.ageOnCutoff.days} ${t('days')}`;

  const base = buildBaseReport('school', t('modeSchool'), t('sectionSchoolDesc'), t, {
    title: t('pdfYourInputs'),
    content: [
      kv(t('dob'), formatDateParts(dob, language)),
      kv(t('admissionYear'), String(admissionYear)),
    ],
  });

  downloadReport('school', base, [
    {
      title: t('pdfKeyResults'),
      content: [
        kv(t('cutoffDateLabel'), formatDateParts(result.cutoffDate, language)),
        kv(t('ageOnCutoff'), ageLabel),
        kv(t('eligibilityStatus'), result.eligible ? t('eligible') : t('notEligible')),
        kv(t('gradeSuggestion'), result.eligible ? result.gradeSuggestion : t('notEligibleClass1')),
        text(t('schoolDisclaimer')),
      ],
    },
  ]);
}

export function downloadEmbedPdf(options: {
  t: TFn;
  language: Language;
  dob: DateParts;
  width: number;
  height: number;
  embedSrc: string;
  embedCode: string;
}) {
  const { t, language, dob, width, height, embedSrc, embedCode } = options;

  const base = buildBaseReport('embed', t('modeEmbed'), t('sectionEmbedDesc'), t, {
    title: t('pdfEmbedSettings'),
    content: [
      kv(t('defaultDobEmbed'), formatDateParts(dob, language)),
      kv(t('embedWidth'), `${width}px`),
      kv(t('embedHeight'), `${height}px`),
      kv(t('pdfEmbedUrl'), embedSrc),
    ],
  });

  downloadReport('embed', base, [
    {
      title: t('embedCodeLabel'),
      intro: t('embedDesc'),
      content: [text(embedCode)],
    },
  ]);
}
