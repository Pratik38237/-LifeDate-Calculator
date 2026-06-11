import { useMemo, useState } from 'react';
import { AchievementBadges } from '../components/AchievementBadges';
import { CountdownWidgets } from '../components/CountdownWidgets';
import { DatePresets } from '../components/DatePresets';
import { DateSelector } from '../components/DateSelector';
import { FormPanelLayout } from '../components/FormPanelLayout';
import { ExtraInfo } from '../components/ExtraInfo';
import { FunFactsPanel } from '../components/FunFactsPanel';
import { HistoryPanel } from '../components/HistoryPanel';
import { LifeTimelineChart } from '../components/LifeTimelineChart';
import { MilestonesPanel } from '../components/MilestonesPanel';
import { MiniCalendar } from '../components/MiniCalendar';
import { PlanetaryAnimation } from '../components/PlanetaryAnimation';
import { PremiumInsights } from '../components/PremiumInsights';
import { ReminderPanel } from '../components/ReminderPanel';
import { ResultPanel } from '../components/ResultPanel';
import { RetirementPanel } from '../components/RetirementPanel';
import { SwapResetBar } from '../components/SwapResetBar';
import { TimeOfBirthInput } from '../components/TimeOfBirthInput';
import { TimezonePanel } from '../components/TimezonePanel';
import { useSettings } from '../context/SettingsContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useLanguage } from '../i18n/LanguageContext';
import type { DateParts, SavedCalculation, TimeParts } from '../types';
import { PdfExportBar } from '../components/PdfExportBar';
import { downloadSingleAgePdf } from '../utils/pdfBuilders';
import { calculatePreciseAge } from '../utils/preciseAge';
import { calculateRetirement } from '../utils/retirement';
import { todayDateParts } from '../utils/dateHelpers';
import { buildShareUrl } from '../utils/shareUrl';

export function HomePage() {
  const { t, language } = useLanguage();
  const { useTimeOfBirth, setUseTimeOfBirth, country } = useSettings();
  const [dob, setDob] = useState<DateParts>(() => todayDateParts());
  const [dobTime, setDobTime] = useState<TimeParts>({ hour: 8, minute: 30 });
  const [target, setTarget] = useState<DateParts>(() => todayDateParts());
  const [targetTime, setTargetTime] = useState<TimeParts>({ hour: 12, minute: 0 });
  const [retirementAge, setRetirementAge] = useLocalStorage('age-calculator-retire-age', 60);
  const [history, setHistory] = useLocalStorage<SavedCalculation[]>('age-calculator-history', []);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const dobTimeForCalc = useTimeOfBirth ? dobTime : undefined;
  const targetTimeForCalc = useTimeOfBirth ? targetTime : undefined;

  const result = useMemo(() => {
    try {
      return {
        data: calculatePreciseAge(dob, target, dobTimeForCalc, targetTimeForCalc),
        error: null,
      };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : t('errorGeneric'),
      };
    }
  }, [
    dob.year,
    dob.month,
    dob.day,
    target.year,
    target.month,
    target.day,
    dobTime.hour,
    dobTime.minute,
    targetTime.hour,
    targetTime.minute,
    useTimeOfBirth,
    t,
  ]);

  const retirementResult = useMemo(() => {
    if (!result.data) return null;
    return calculateRetirement(dob, target, retirementAge);
  }, [
    dob.year,
    dob.month,
    dob.day,
    target.year,
    target.month,
    target.day,
    retirementAge,
    result.data,
  ]);

  const handleDobChange = (next: DateParts) => {
    setDob(next);
  };

  const handleTargetChange = (next: DateParts) => {
    setTarget(next);
  };

  const handlePresetTarget = (next: DateParts) => {
    setTarget(next);
  };

  const handleReset = () => {
    setDob(todayDateParts());
    setDobTime({ hour: 8, minute: 30 });
    setTarget(todayDateParts());
    setTargetTime({ hour: 12, minute: 0 });
  };

  const handleSwap = () => {
    setDob(target);
    setTarget(dob);
  };

  const handleExportPdf = () => {
    if (!result.data) return;
    downloadSingleAgePdf({
      t,
      language,
      result: result.data,
      retirement: retirementResult,
      retirementAge,
      country,
      dobTime: useTimeOfBirth ? dobTime : undefined,
      targetTime: useTimeOfBirth ? targetTime : undefined,
      useTimeOfBirth,
    });
  };

  return (
    <main className="app__main">
      {result.data && (
        <>
          <PdfExportBar onExport={handleExportPdf} />
          <CountdownWidgets
            result={result.data}
            retirementDays={retirementResult?.status === 'pending' ? retirementResult.remaining?.totalDays : null}
          />
          <ResultPanel
            result={result.data}
            onSave={() => {
              const label = window.prompt(t('savePrompt'), t('saveDefault'))?.trim() || t('savedDefault');
              setHistory((prev) => [{ id: crypto.randomUUID(), label, result: result.data! }, ...prev].slice(0, 20));
            }}
            onCopy={async () => {
              try {
                await navigator.clipboard.writeText(`${result.data!.breakdown.years} years`);
                setCopyStatus('copied');
              } catch {
                setCopyStatus('error');
              }
            }}
            onExportPdf={handleExportPdf}
            copyStatus={copyStatus}
          />
          <div className="calendar-row">
            <MiniCalendar date={result.data.dob} caption={t('dob')} />
            <span className="calendar-row__divider">···</span>
            <MiniCalendar date={result.data.target} caption={t('ageAt')} />
          </div>
          <ExtraInfo result={result.data} />
          {retirementResult && (
            <RetirementPanel
              retirementAge={retirementAge}
              onRetirementAgeChange={setRetirementAge}
              result={retirementResult}
            />
          )}
          <LifeTimelineChart result={result.data} />
          <PlanetaryAnimation totalDays={result.data.breakdown.totalDays} />
          <AchievementBadges result={result.data} />
          <MilestonesPanel result={result.data} />
          <FunFactsPanel result={result.data} />
          <PremiumInsights result={result.data} />
          <TimezonePanel />
          <ReminderPanel defaultDate={result.data.target} defaultTitle={t('nextBirthday')} />
        </>
      )}

      {result.error && <div className="error-banner">{result.error}</div>}

      <FormPanelLayout id="main-form" caption={t('formVisualCaption')}>
            <label className="toggle-row">
              <input
                type="checkbox"
                checked={useTimeOfBirth}
                onChange={(e) => setUseTimeOfBirth(e.target.checked)}
              />
              {t('includeTimeOfBirth')}
            </label>
            <DateSelector label={t('dob')} value={dob} onChange={handleDobChange} idPrefix="dob" />
            {useTimeOfBirth && <TimeOfBirthInput value={dobTime} onChange={setDobTime} />}

            <DateSelector
              label={t('ageAt')}
              value={target}
              onChange={handleTargetChange}
              idPrefix="target"
            />
            {useTimeOfBirth && (
              <TimeOfBirthInput value={targetTime} onChange={setTargetTime} label={t('timeAt')} />
            )}

            <DatePresets
              dob={dob}
              onSelectTarget={handlePresetTarget}
              onSelectToday={() => handlePresetTarget(todayDateParts())}
            />
            <SwapResetBar onSwap={handleSwap} onReset={handleReset} />

            <div className="form-panel__actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() =>
                  navigator.clipboard.writeText(buildShareUrl({ mode: 'single', dob, target }))
                }
              >
                {t('shareLink')}
              </button>
              <button type="button" className="secondary-btn" onClick={handleExportPdf}>
                {t('exportPdf')}
              </button>
            </div>
      </FormPanelLayout>

      <HistoryPanel
        history={history}
        onLoad={(item) => {
          setDob(item.result.dob);
          setTarget(item.result.target);
        }}
        onRemove={(id) => setHistory((prev) => prev.filter((i) => i.id !== id))}
        onClear={() => setHistory([])}
      />
    </main>
  );
}
