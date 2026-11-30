import { useEffect, useState } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { HomeView } from './components/HomeView';
import { LaserCareView } from './components/LaserCareView';
import { RecordsView } from './components/RecordsView';
import { ScheduleView } from './components/ScheduleView';
import { TreatmentModal } from './components/TreatmentModal';
import {
  AppointmentRecord,
  ExerciseTask,
  INITIAL_EXERCISES,
  INITIAL_PAIN_LOGS,
  PainLogEntry,
  TabId,
  TreatmentProtocol,
} from './data/clinicData';

const STORAGE_KEYS = {
  appointments: 'physio_care_appointments_v1',
  painLogs: 'physio_care_pain_logs_v1',
  exercises: 'physio_care_exercises_v1',
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('clinic-home');
  const [selectedTreatmentForModal, setSelectedTreatmentForModal] =
    useState<TreatmentProtocol | null>(null);
  const [scheduleTreatmentId, setScheduleTreatmentId] = useState<string>('laser-pain-therapy');

  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() =>
    loadStored<AppointmentRecord[]>(STORAGE_KEYS.appointments, [])
  );
  const [painLogs, setPainLogs] = useState<PainLogEntry[]>(() =>
    loadStored<PainLogEntry[]>(STORAGE_KEYS.painLogs, INITIAL_PAIN_LOGS)
  );
  const [exercises, setExercises] = useState<ExerciseTask[]>(() =>
    loadStored<ExerciseTask[]>(STORAGE_KEYS.exercises, INITIAL_EXERCISES)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [appointments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.painLogs, JSON.stringify(painLogs));
    } catch {
      // Ignore storage quota errors
    }
  }, [painLogs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.exercises, JSON.stringify(exercises));
    } catch {
      // Ignore storage quota errors
    }
  }, [exercises]);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScheduleTreatment = (treatmentId: string) => {
    setScheduleTreatmentId(treatmentId);
    handleSelectTab('book-consultation');
  };

  const handleBookAppointment = (record: AppointmentRecord) => {
    setAppointments((prev) => [record, ...prev]);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddPainLog = (entry: PainLogEntry) => {
    setPainLogs((prev) => [...prev, entry]);
  };

  const handleToggleExercise = (id: string) => {
    setExercises((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, completed: !ex.completed } : ex))
    );
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <HeaderNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        appointmentCount={appointments.length}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-24 pb-24 md:pb-12">
        {activeTab === 'clinic-home' && (
          <HomeView
            onSelectTab={handleSelectTab}
            onInspectTreatment={setSelectedTreatmentForModal}
            onScheduleTreatment={handleScheduleTreatment}
          />
        )}

        {activeTab === 'laser-treatments' && (
          <LaserCareView
            onInspectTreatment={setSelectedTreatmentForModal}
            onScheduleTreatment={handleScheduleTreatment}
          />
        )}

        {activeTab === 'book-consultation' && (
          <ScheduleView
            key={scheduleTreatmentId}
            preselectedTreatmentId={scheduleTreatmentId}
            onBookAppointment={handleBookAppointment}
            onViewRecords={() => handleSelectTab('patient-portal')}
          />
        )}

        {activeTab === 'patient-portal' && (
          <RecordsView
            appointments={appointments}
            painLogs={painLogs}
            exercises={exercises}
            onCancelAppointment={handleCancelAppointment}
            onAddPainLog={handleAddPainLog}
            onToggleExercise={handleToggleExercise}
            onGoToSchedule={() => handleSelectTab('book-consultation')}
          />
        )}
      </main>

      <TreatmentModal
        treatment={selectedTreatmentForModal}
        onClose={() => setSelectedTreatmentForModal(null)}
        onScheduleTreatment={handleScheduleTreatment}
      />
    </div>
  );
}
