import { useState } from 'react';
import {
  CLINIC_INFO,
  CORE_TREATMENTS,
  EXTRA_LASER_PROTOCOLS,
  TreatmentProtocol,
} from '../data/clinicData';

interface LaserCareViewProps {
  onInspectTreatment: (treatment: TreatmentProtocol) => void;
  onScheduleTreatment: (treatmentId: string) => void;
}

type FilterCategory = 'all' | 'spine' | 'joints' | 'sports';

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Protocols' },
  { id: 'spine', label: 'Spine & Nerve' },
  { id: 'joints', label: 'Joints & Arthritis' },
  { id: 'sports', label: 'Sports & Rehab' },
];

export function LaserCareView({
  onInspectTreatment,
  onScheduleTreatment,
}: LaserCareViewProps) {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [depthMode, setDepthMode] = useState<'superficial' | 'deep'>('deep');

  const allProtocols = [...CORE_TREATMENTS, ...EXTRA_LASER_PROTOCOLS];
  const visibleProtocols =
    filter === 'all'
      ? allProtocols
      : allProtocols.filter((item) => item.category === filter);

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Header & Class-IV Technology Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-5 sm:p-8 shadow-sm flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs text-primary font-bold tracking-wide">
              905nm Class-IV Photobiomodulation · {CLINIC_INFO.name}
            </span>
            <h1 className="text-2xl sm:text-4xl text-on-surface font-extrabold tracking-tight text-balance">
              Targeted Laser Care &amp; Rehabilitation Protocols
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Every session at {CLINIC_INFO.name} calibrates therapeutic laser wavelength, pulse
              frequency, and manual mobilization to your exact tissue depth — reducing pain without
              steroid injections or surgery.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={CLINIC_INFO.whatsappDefaultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-5 bg-emerald-600 text-white rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">chat</span>
              <span>Book Appointment on WhatsApp</span>
            </a>
            <a
              href={CLINIC_INFO.telHref}
              className="min-h-[48px] px-5 bg-surface-container-high text-primary rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-colors tabular-nums"
            >
              <span className="material-symbols-outlined text-[20px]">call</span>
              <span>Call: {CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Interactive Tissue Depth & Clinical Parameters Card */}
        <div className="lg:col-span-5 bg-surface-container-lowest rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-on-surface">
              Clinical Penetration Calibrator
            </h2>
            <span className="font-mono text-xs text-primary font-bold tabular-nums">
              {depthMode === 'deep' ? '6–10 cm' : '2–4 cm'}
            </span>
          </div>

          <div className="flex items-center gap-1 p-1 bg-surface-container-low rounded-xl">
            <button
              type="button"
              onClick={() => setDepthMode('superficial')}
              className={`flex-1 min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                depthMode === 'superficial'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Tendon &amp; Surface (2–4 cm)
            </button>
            <button
              type="button"
              onClick={() => setDepthMode('deep')}
              className={`flex-1 min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                depthMode === 'deep'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Deep Spine &amp; Joint (6–10 cm)
            </button>
          </div>

          <div className="bg-surface-container-low rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-on-surface-variant">Target Tissue</span>
              <span className="font-bold text-on-surface">
                {depthMode === 'deep'
                  ? 'Lumbar Discs, Knee Capsule, Sciatic Root'
                  : 'Rotator Cuff Tendons, Plantar Fascia, Ligaments'}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-on-surface-variant">Therapeutic Sensation</span>
              <span className="font-bold text-emerald-700">Gentle Soothing Warmth (Zero Pain)</span>
            </div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-on-surface-variant">Cellular Response</span>
              <span className="font-bold text-primary">ATP Boost + Micro-Circulation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar + Treatment Protocol Grid */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-on-surface tracking-tight">
              All Physiotherapy &amp; Laser Protocols
            </h2>
            <p className="text-sm text-on-surface-variant mt-0.5">
              Select a condition category to review clinical steps and expected session timeline.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter treatments by condition"
            className="flex items-center gap-1 p-1 bg-surface-container-high rounded-xl overflow-x-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleProtocols.map((item) => {
            const waUrl = `${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(item.whatsappText)}`;
            return (
              <article
                key={item.id}
                className="bg-surface-container-lowest rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-11 h-11 rounded-xl ${item.accentBg} flex items-center justify-center shrink-0`}
                    >
                      <span className={`material-symbols-outlined text-[24px] ${item.accentText}`}>
                        {item.icon}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-primary font-semibold">
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-on-surface leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed mt-1.5">
                      {item.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <div className="bg-surface-container-low rounded-xl px-3 py-2">
                      <span className="block font-mono text-[11px] text-on-surface-variant">
                        Session
                      </span>
                      <span className="font-mono text-xs font-bold text-on-surface tabular-nums">
                        {item.sessionDuration}
                      </span>
                    </div>
                    <div className="bg-surface-container-low rounded-xl px-3 py-2">
                      <span className="block font-mono text-[11px] text-on-surface-variant">
                        Typical Plan
                      </span>
                      <span className="font-mono text-xs font-bold text-primary tabular-nums">
                        {item.typicalSessions}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-3 border-t border-outline-variant/20">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onInspectTreatment(item)}
                      className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors py-1.5 cursor-pointer"
                    >
                      View Clinical Protocol →
                    </button>
                    <span className="font-mono text-[11px] text-on-surface-variant">
                      {item.tags.join(' · ')}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onScheduleTreatment(item.id)}
                      className="min-h-[44px] px-3 bg-primary text-on-primary rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-primary-container transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                      <span>Book Slot</span>
                    </button>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3 bg-surface-container-low text-emerald-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-surface-container transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">chat</span>
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
