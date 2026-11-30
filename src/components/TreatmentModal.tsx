import { useEffect } from 'react';
import { CLINIC_INFO, TreatmentProtocol } from '../data/clinicData';

interface TreatmentModalProps {
  treatment: TreatmentProtocol | null;
  onClose: () => void;
  onScheduleTreatment: (treatmentId: string) => void;
}

export function TreatmentModal({
  treatment,
  onClose,
  onScheduleTreatment,
}: TreatmentModalProps) {
  useEffect(() => {
    if (!treatment) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [treatment, onClose]);

  if (!treatment) return null;

  const whatsappUrl = `${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(treatment.whatsappText)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-on-surface/50 backdrop-blur-sm p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="treatment-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full md:max-w-xl bg-surface-container-lowest rounded-t-3xl md:rounded-2xl shadow-xl overflow-hidden max-h-[90dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-outline-variant/60" />
        </div>

        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 pt-3 md:pt-6 pb-4 border-b border-outline-variant/25">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-11 h-11 rounded-xl ${treatment.accentBg} flex items-center justify-center shrink-0`}
            >
              <span className={`material-symbols-outlined text-[24px] ${treatment.accentText}`}>
                {treatment.icon}
              </span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold">
                <span>{treatment.badge}</span>
                <span aria-hidden="true">·</span>
                <span>{treatment.wavelength}</span>
              </div>
              <h2
                id="treatment-modal-title"
                className="text-lg sm:text-xl font-extrabold text-on-surface tracking-tight"
              >
                {treatment.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close protocol details"
            className="w-11 h-11 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container flex items-center justify-center shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto flex flex-col gap-5">
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            {treatment.summary}
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-surface-container-low rounded-xl p-3.5">
              <span className="block font-mono text-[11px] text-on-surface-variant uppercase tracking-wide">
                Session Duration
              </span>
              <span className="block text-base font-bold text-on-surface tabular-nums mt-0.5">
                {treatment.sessionDuration}
              </span>
            </div>
            <div className="bg-surface-container-low rounded-xl p-3.5">
              <span className="block font-mono text-[11px] text-on-surface-variant uppercase tracking-wide">
                Typical Plan
              </span>
              <span className="block text-base font-bold text-primary tabular-nums mt-0.5">
                {treatment.typicalSessions}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-on-surface mb-2.5">
              Clinical Protocol Steps
            </h3>
            <ul className="space-y-2">
              {treatment.clinicalApproach.map((point, idx) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-on-surface-variant leading-relaxed"
                >
                  <span className="font-mono text-xs font-bold text-primary mt-0.5 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-on-surface mb-2">
              Conditions Treated
            </h3>
            <p className="text-sm text-on-surface-variant font-medium">
              {treatment.idealFor.join(' · ')}
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6 pt-3 border-t border-outline-variant/25 bg-surface-container-low/50 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => {
              onScheduleTreatment(treatment.id);
              onClose();
            }}
            className="flex-1 min-h-[48px] px-4 bg-primary text-on-primary rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">calendar_month</span>
            <span>Schedule Clinic Visit</span>
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[48px] px-4 bg-emerald-600 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
            <span>Book Appointment on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
