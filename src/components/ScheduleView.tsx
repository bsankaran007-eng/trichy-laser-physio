import { FormEvent, useMemo, useState } from 'react';
import {
  AppointmentRecord,
  CLINIC_INFO,
  CORE_TREATMENTS,
  EXTRA_LASER_PROTOCOLS,
  TIME_SLOTS,
} from '../data/clinicData';

interface ScheduleViewProps {
  preselectedTreatmentId: string;
  onBookAppointment: (appointment: AppointmentRecord) => void;
  onViewRecords: () => void;
}

interface DayOption {
  iso: string;
  dayShort: string;
  dateNum: string;
  monthShort: string;
  displayFull: string;
}

function getUpcomingClinicDays(): DayOption[] {
  const days: DayOption[] = [];
  const cursor = new Date();
  while (days.length < 7) {
    // Clinic standard hours Mon-Sat; skip Sunday in default quick picker
    if (cursor.getDay() !== 0) {
      const iso = cursor.toISOString().split('T')[0];
      days.push({
        iso,
        dayShort: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
        dateNum: String(cursor.getDate()).padStart(2, '0'),
        monthShort: cursor.toLocaleDateString('en-US', { month: 'short' }),
        displayFull: cursor.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function ScheduleView({
  preselectedTreatmentId,
  onBookAppointment,
  onViewRecords,
}: ScheduleViewProps) {
  const allTreatments = useMemo(
    () => [...CORE_TREATMENTS, ...EXTRA_LASER_PROTOCOLS],
    []
  );
  const dayOptions = useMemo(() => getUpcomingClinicDays(), []);

  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(
    preselectedTreatmentId || allTreatments[0].id
  );
  const [selectedDateIso, setSelectedDateIso] = useState<string>(dayOptions[0].iso);
  const [selectedSlot, setSelectedSlot] = useState<string>('10:30 AM');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedRecord, setConfirmedRecord] = useState<AppointmentRecord | null>(null);

  const selectedTreatment =
    allTreatments.find((t) => t.id === selectedTreatmentId) || allTreatments[0];
  const selectedDay =
    dayOptions.find((d) => d.iso === selectedDateIso) || dayOptions[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = patientName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter the patient full name.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setErrorMsg('');
    const newRecord: AppointmentRecord = {
      id: `PC-${Math.floor(1000 + Math.random() * 9000)}`,
      patientName: trimmedName,
      phone: trimmedPhone,
      treatmentId: selectedTreatment.id,
      treatmentTitle: selectedTreatment.title,
      dateISO: selectedDay.iso,
      dateDisplay: selectedDay.displayFull,
      timeSlot: selectedSlot,
      notes: notes.trim() || 'Initial laser & physiotherapy evaluation',
      status: 'Confirmed',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    onBookAppointment(newRecord);
    setConfirmedRecord(newRecord);
  };

  const whatsappBookingHref = `${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(
    `Hi ${CLINIC_INFO.name}, I would like to book ${selectedTreatment.title} on ${selectedDay.displayFull} at ${selectedSlot}.${
      patientName.trim() ? ` Patient: ${patientName.trim()}.` : ''
    }`
  )}`;

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-primary font-bold tracking-wide">
            Appointment Scheduling · {CLINIC_INFO.name}
          </span>
          <h1 className="text-2xl sm:text-3xl text-on-surface font-extrabold tracking-tight">
            Book Your Physiotherapy &amp; Laser Visit
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant">
            {CLINIC_INFO.address} · {CLINIC_INFO.hours} ({CLINIC_INFO.hoursNote})
          </p>
        </div>

        <a
          href={CLINIC_INFO.telHref}
          className="self-start sm:self-auto min-h-[44px] px-4 bg-surface-container-high text-primary rounded-xl text-sm font-semibold inline-flex items-center gap-2 hover:bg-surface-container-highest transition-colors whitespace-nowrap shrink-0 tabular-nums"
        >
          <span className="material-symbols-outlined text-[18px]">call</span>
          <span>Call: {CLINIC_INFO.phoneDisplay}</span>
        </a>
      </section>

      {confirmedRecord ? (
        <section
          aria-live="polite"
          className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-5"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[28px]">check_circle</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs font-bold text-emerald-700">
                Booking Reference #{confirmedRecord.id}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-on-surface">
                Appointment Reserved at {CLINIC_INFO.name}
              </h2>
              <p className="text-sm text-on-surface-variant">
                Saved to your Patient Records. You can also send your slot directly to our clinic
                desk on WhatsApp for instant check-in.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-surface-container-low rounded-xl p-4">
            <div>
              <span className="block font-mono text-[11px] text-on-surface-variant">
                Treatment Protocol
              </span>
              <span className="text-sm font-bold text-on-surface">
                {confirmedRecord.treatmentTitle}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[11px] text-on-surface-variant">
                Date &amp; Time
              </span>
              <span className="text-sm font-bold text-primary tabular-nums">
                {confirmedRecord.dateDisplay} · {confirmedRecord.timeSlot}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[11px] text-on-surface-variant">
                Patient Contact
              </span>
              <span className="text-sm font-bold text-on-surface tabular-nums">
                {confirmedRecord.patientName} ({confirmedRecord.phone})
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(
                `Hi ${CLINIC_INFO.name}, my booking ref is ${confirmedRecord.id} for ${confirmedRecord.treatmentTitle} on ${confirmedRecord.dateDisplay} at ${confirmedRecord.timeSlot}. Name: ${confirmedRecord.patientName}, Phone: ${confirmedRecord.phone}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-5 bg-emerald-600 text-white rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">chat</span>
              <span>Book Appointment on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onViewRecords}
              className="min-h-[48px] px-5 bg-primary text-on-primary rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-primary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">clinical_notes</span>
              <span>View in Patient Records</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmedRecord(null)}
              className="min-h-[48px] px-5 bg-surface-container-low text-on-surface rounded-xl text-sm font-semibold inline-flex items-center justify-center hover:bg-surface-container transition-colors cursor-pointer"
            >
              Schedule Another Visit
            </button>
          </div>
        </section>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Column: Treatment, Date & Time Selection */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Step 1: Select Treatment */}
            <div className="bg-surface-container-lowest rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-bold text-on-surface">
                  1. Select Treatment Protocol
                </h2>
                <span className="font-mono text-xs text-primary font-semibold">
                  {selectedTreatment.sessionDuration}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {allTreatments.map((t) => {
                  const selected = t.id === selectedTreatmentId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTreatmentId(t.id)}
                      className={`min-h-[56px] p-3.5 rounded-xl text-left flex items-center gap-3 transition-all cursor-pointer border ${
                        selected
                          ? 'bg-primary-fixed/45 border-primary text-on-surface shadow-sm'
                          : 'bg-surface-container-low border-transparent text-on-surface-variant hover:bg-surface-container'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[20px] shrink-0 ${
                          selected ? 'text-primary' : 'text-on-surface-variant'
                        }`}
                      >
                        {t.icon}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-sm font-bold text-on-surface truncate">
                          {t.title}
                        </span>
                        <span className="block font-mono text-[11px] text-on-surface-variant">
                          {t.badge} · {t.typicalSessions}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Select Date & Time Slot */}
            <div className="bg-surface-container-lowest rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-5">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-on-surface">
                  2. Choose Preferred Day &amp; Slot
                </h2>
                <p className="font-mono text-xs text-on-surface-variant mt-0.5">
                  Monday – Saturday · Instant confirmation
                </p>
              </div>

              {/* Horizontal Date Scroller */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {dayOptions.map((day) => {
                  const active = day.iso === selectedDateIso;
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      onClick={() => setSelectedDateIso(day.iso)}
                      className={`min-w-[68px] min-h-[68px] px-3 py-2 rounded-xl flex flex-col items-center justify-center gap-0.5 shrink-0 transition-all cursor-pointer ${
                        active
                          ? 'bg-primary text-on-primary shadow-sm'
                          : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      <span className="font-mono text-[11px] opacity-85">{day.dayShort}</span>
                      <span className="text-lg font-extrabold tabular-nums leading-tight">
                        {day.dateNum}
                      </span>
                      <span className="font-mono text-[10px] opacity-85">{day.monthShort}</span>
                    </button>
                  );
                })}
              </div>

              {/* Time Slots */}
              <div className="flex flex-col gap-4">
                {Object.entries(TIME_SLOTS).map(([period, slots]) => (
                  <div key={period} className="flex flex-col gap-2">
                    <span className="font-mono text-xs font-semibold text-on-surface-variant">
                      {period}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {slots.map((slot) => {
                        const active = slot === selectedSlot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`min-h-[44px] px-3 py-2 rounded-xl font-mono text-xs font-semibold tabular-nums transition-all cursor-pointer ${
                              active
                                ? 'bg-primary text-on-primary shadow-sm'
                                : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Patient Details & Quick WhatsApp */}
          <div className="lg:col-span-5 bg-surface-container-lowest rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4 lg:sticky lg:top-24">
            <h2 className="text-base sm:text-lg font-bold text-on-surface">
              3. Patient Contact Details
            </h2>

            <div className="bg-surface-container-low rounded-xl p-3.5 flex flex-col gap-1">
              <span className="font-mono text-[11px] text-primary font-semibold">
                Selected Appointment
              </span>
              <span className="text-sm font-bold text-on-surface">{selectedTreatment.title}</span>
              <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                {selectedDay.displayFull} · {selectedSlot}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="patient-name" className="text-xs font-bold text-on-surface">
                Patient Full Name
              </label>
              <input
                id="patient-name"
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="e.g. Anand Raj"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="patient-phone" className="text-xs font-bold text-on-surface">
                Mobile / WhatsApp Number
              </label>
              <input
                id="patient-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 98765 43210"
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary tabular-nums"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="pain-notes" className="text-xs font-bold text-on-surface">
                Pain Area or Symptoms (Optional)
              </label>
              <textarea
                id="pain-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Lower back spasm for 2 weeks, stiffness while standing"
                className="w-full p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary resize-none"
              />
            </div>

            {errorMsg ? (
              <p role="alert" className="text-xs font-semibold text-error">
                {errorMsg}
              </p>
            ) : null}

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="submit"
                className="w-full min-h-[48px] px-4 bg-primary text-on-primary rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary-container active:scale-[0.98] transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">event_available</span>
                <span>Confirm Clinic Appointment</span>
              </button>

              <a
                href={whatsappBookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-4 bg-emerald-600 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-emerald-700 active:scale-[0.98] transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">chat</span>
                <span>Book Appointment on WhatsApp</span>
              </a>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
