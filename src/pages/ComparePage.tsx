import { useMemo, useState } from 'react';
import { DateSelector } from '../components/DateSelector';
import { FormPanelLayout } from '../components/FormPanelLayout';
import { MultiComparePanel } from '../components/MultiComparePanel';
import { PdfExportBar } from '../components/PdfExportBar';
import { useLanguage } from '../i18n/LanguageContext';
import type { DateParts, PersonEntry } from '../types';
import { todayDateParts } from '../utils/dateHelpers';
import { compareMultiplePeople } from '../utils/multiCompare';
import { downloadComparePdf } from '../utils/pdfBuilders';

function createDefaultPeople(): PersonEntry[] {
  const today = todayDateParts();
  return [
    { id: '1', name: 'Person 1', dob: today },
    { id: '2', name: 'Person 2', dob: today },
    { id: '3', name: 'Person 3', dob: today },
  ];
}

export function ComparePage() {
  const { t, language } = useLanguage();
  const [people, setPeople] = useState<PersonEntry[]>(() => createDefaultPeople());
  const [target, setTarget] = useState<DateParts>(() => todayDateParts());

  const comparison = useMemo(() => {
    try {
      return { data: compareMultiplePeople(people, target), error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : t('errorCompare') };
    }
  }, [people, target, t]);

  const updatePerson = (id: string, patch: Partial<PersonEntry>) => {
    setPeople((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const addPerson = () => {
    if (people.length >= 6) return;
    setPeople((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: `Person ${prev.length + 1}`,
        dob: todayDateParts(),
      },
    ]);
  };

  const removePerson = (id: string) => {
    if (people.length <= 2) return;
    setPeople((prev) => prev.filter((p) => p.id !== id));
  };

  const handleExportPdf = () => {
    if (!comparison.data) return;
    downloadComparePdf({ t, language, people, comparison: comparison.data });
  };

  return (
    <main className="app__main">
      {comparison.data && (
        <>
          <PdfExportBar onExport={handleExportPdf} />
          <MultiComparePanel people={people} comparison={comparison.data} />
        </>
      )}
      {comparison.error && <div className="error-banner">{comparison.error}</div>}

      <FormPanelLayout illustration="compare" caption={t('compareVisualCaption')}>
        {people.map((person, index) => (
          <div key={person.id} className="person-field">
            <div className="person-field__header">
              <label className="person-field__name-label">{person.name || `Person ${index + 1}`}</label>
              {people.length > 2 && (
                <button type="button" className="text-btn" onClick={() => removePerson(person.id)}>
                  {t('remove')}
                </button>
              )}
            </div>
            <input
              className="person-field__name-input"
              value={person.name}
              onChange={(e) => updatePerson(person.id, { name: e.target.value })}
            />
            <DateSelector
              label={t('dob')}
              value={person.dob}
              onChange={(dob) => updatePerson(person.id, { dob })}
              idPrefix={`person-${person.id}`}
            />
          </div>
        ))}

        <button type="button" className="secondary-btn" onClick={addPerson}>
          + {t('addPerson')}
        </button>

        <DateSelector label={t('compareOn')} value={target} onChange={setTarget} idPrefix="target" />
      </FormPanelLayout>
    </main>
  );
}
