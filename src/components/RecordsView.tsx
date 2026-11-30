import { FormEvent, useState } from 'react';
import {
  AppointmentRecord,
  CLINIC_INFO,
  ExerciseTask,
  PainLogEntry,
} from '../data/clinicData';

interface RecordsViewProps {
  appointments: AppointmentRecord[];
  painLogs: PainLogEntry[];
  exercises: ExerciseTask[];
  onCancelAppointment: (id: string) => void;
  onAddPainLog: (entry: PainLogEntry) => void;
  onToggleExercise: (id: string) => void;
  onGoToSchedule: () => void;
}

export function RecordsView({
  appointments,
  painLogs,
  exercises,
  onCancelAppointment,
  onAddPainLog,
  onToggleExercise,
  onGoToSchedule,
}: RecordsViewProps) {
  const [painScoreInput, setPainScoreInput] = useState(3);
  const [mobilityInput, setMobilityInput] = useState(85);
  const [noteInput, setNoteInput] = useState('');

  const completedCount = exercises.filter((ex) => ex.completed).length;
  const latestLog = painLogs[painLogs.length - 1];

  const handleLogSubmit = (e: FormEvent) => {
    e.preventDefault();
    onAddPainLog({
      id: `log-${Date.now()}`,
      dateLabel: `Check-in · ${new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      })}`,
      painScore: painScoreInput,
      mobilityScore: mobilityInput,
      note: noteInput.trim() || 'Daily pain and range-of-motion check-in logged.',
    });
    setNoteInput('');
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-primary font-bold tracking-wide">
            Patient Care Portal · {CLINIC_INFO.name}
          </span>
          <h1 className="text-2xl sm:text-3xl text-on-surface font-extrabold tracking-tight">
            Appointments &amp; Recovery Records
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant">
            Track scheduled visits at {CLINIC_INFO.name}, log pain reduction across laser sessions,
            and complete daily home exercises.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onGoToSchedule}
            className="min-h-[44px] px-4 bg-primary text-on-primary rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:bg-primary-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>New Appointment</span>
          </button>
          <a
            href={CLINIC_INFO.telHref}
            className="min-h-[44px] px-4 bg-surface-container-high text-primary rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:bg-surface-container-highest transition-colors tabular-nums"
          >
            <span className="material-symbols-outlined text-[18px]">call</span>
            <span>Call: {CLINIC_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      {/* Top Recovery KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <span className="font-mono text-xs text-on-surface-variant">Upcoming Visits</span>
            <p className="text-2xl font-extrabold text-on-surface tabular-nums mt-0.5">
              {appointments.length}
            </p>
          </div>
          <div className="w-11 h-11 rounded-full bg-primary-fixed text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[22px]">calendar_month</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <span className="font-mono text-xs text-on-surface-variant">Latest Pain Score</span>
            <p className="text-2xl font-extrabold text-emerald-700 tabular-nums mt-0.5">
              {latestLog ? `${latestLog.painScore}/10` : '—'}
            </p>
          </div>
          <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <span className="material-symbols-outlined text-[22px]">trending_down</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <span className="font-mono text-xs text-on-surface-variant">Home Rehab Today</span>
            <p className="text-2xl font-extrabold text-primary tabular-nums mt-0.5">
              {completedCount}/{exercises.length}
            </p>
          </div>
          <div className="w-11 h-11 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center">
            <span className="material-symbols-outlined text-[22px]">fitness_center</span>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Scheduled Clinic Visits + Home Exercise Checklist */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <section className="bg-surface-container-lowest rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-on-surface">
                Booked Clinic Visits
              </h2>
              <span className="font-mono text-xs text-on-surface-variant">
                {CLINIC_INFO.shortAddress}
              </span>
            </div>

            {appointments.length === 0 ? (
              <div className="bg-surface-container-low rounded-xl p-6 text-center flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-[32px] text-primary">
                  event_note
                </span>
                <p className="text-sm text-on-surface-variant">
                  No appointments scheduled yet. Reserve a slot online or book via WhatsApp.
                </p>
                <div className="flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={onGoToSchedule}
                    className="min-h-[44px] px-4 bg-primary text-on-primary rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    Schedule Visit
                  </button>
                  <a
                    href={CLINIC_INFO.whatsappDefaultHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 bg-emerald-600 text-white rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    Book Appointment on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {appointments.map((appt) => (
                  <div
                    key={appt.id}
                    className="bg-surface-container-low rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex flex-col gap-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="font-bold text-primary">#{appt.id}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-emerald-700">{appt.status}</span>
                      </div>
                      <h3 className="text-base font-bold text-on-surface">{appt.treatmentTitle}</h3>
                      <p className="font-mono text-xs text-on-surface-variant tabular-nums">
                        {appt.dateDisplay} · {appt.timeSlot} · {appt.patientName}
                      </p>
                      {appt.notes ? (
                        <p className="text-xs text-on-surface-variant mt-0.5">{appt.notes}</p>
                      ) : null}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={`${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(
                          `Hi ${CLINIC_INFO.name}, following up on booking ${appt.id} (${appt.treatmentTitle} on ${appt.dateDisplay} at ${appt.timeSlot}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] px-3 bg-emerald-600 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1 hover:bg-emerald-700"
                      >
                        <span className="material-symbols-outlined text-[16px]">chat</span>
                        <span>WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onCancelAppointment(appt.id)}
                        className="min-h-[40px] px-3 bg-surface-container-lowest text-error rounded-lg text-xs font-semibold hover:bg-error-container/40 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Daily Home Exercises */}
          <section className="bg-surface-container-lowest rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-on-surface">
                  Prescribed Home Mobility Plan
                </h2>
                <p className="text-xs text-on-surface-variant">
                  Gentle stabilization routines prescribed between laser clinic sessions.
                </p>
              </div>
              <span className="font-mono text-xs font-bold text-primary tabular-nums">
                {Math.round((completedCount / exercises.length) * 100)}% Done
              </span>
            </div>

            <div className="flex flex-col divide-y divide-outline-variant/20">
              {exercises.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => onToggleExercise(ex.id)}
                  className="w-full min-h-[60px] py-3 flex items-center justify-between gap-3 text-left hover:bg-surface-container-low/60 px-2 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                        ex.completed
                          ? 'bg-emerald-600 text-white'
                          : 'border-2 border-outline-variant bg-surface-container-lowest'
                      }`}
                    >
                      {ex.completed ? (
                        <span className="material-symbols-outlined text-[16px]">check</span>
                      ) : null}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block text-sm font-bold ${
                          ex.completed ? 'line-through text-on-surface-variant' : 'text-on-surface'
                        }`}
                      >
                        {ex.title}
                      </span>
                      <span className="block font-mono text-xs text-on-surface-variant">
                        {ex.targetArea} · {ex.frequency}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-xs font-semibold text-primary tabular-nums shrink-0">
                    {ex.duration}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Pain & Mobility Progress Log */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <section className="bg-surface-container-lowest rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4">
            <h2 className="text-lg font-bold text-on-surface">
              Pain &amp; Mobility Session Log
            </h2>

            <div className="flex flex-col gap-2.5">
              {painLogs.map((log) => (
                <div
                  key={log.id}
                  className="bg-surface-container-low rounded-xl p-3.5 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-bold text-on-surface">{log.dateLabel}</span>
                    <span className="text-primary font-semibold tabular-nums">
                      Pain {log.painScore}/10 · Mobility {log.mobilityScore}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-200"
                      style={{ width: `${log.mobilityScore}%` }}
                    />
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{log.note}</p>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleLogSubmit}
              className="pt-3 border-t border-outline-variant/25 flex flex-col gap-3"
            >
              <h3 className="text-sm font-bold text-on-surface">Add Today&apos;s Check-In</h3>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="pain-slider"
                    className="font-mono text-xs text-on-surface-variant tabular-nums"
                  >
                    Pain (0–10): <strong className="text-on-surface">{painScoreInput}</strong>
                  </label>
                  <input
                    id="pain-slider"
                    type="range"
                    min={0}
                    max={10}
                    value={painScoreInput}
                    onChange={(e) => setPainScoreInput(Number(e.target.value))}
                    className="accent-primary cursor-pointer"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="mobility-slider"
                    className="font-mono text-xs text-on-surface-variant tabular-nums"
                  >
                    Mobility: <strong className="text-primary">{mobilityInput}%</strong>
                  </label>
                  <input
                    id="mobility-slider"
                    type="range"
                    min={10}
                    max={100}
                    step={5}
                    value={mobilityInput}
                    onChange={(e) => setMobilityInput(Number(e.target.value))}
                    className="accent-primary cursor-pointer"
                  />
                </div>
              </div>

              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="How does your joint or back feel today?"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
              />

              <button
                type="submit"
                className="w-full min-h-[44px] px-4 bg-surface-container-high text-primary rounded-xl text-sm font-semibold hover:bg-surface-container-highest transition-colors cursor-pointer"
              >
                Save Recovery Check-In
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
