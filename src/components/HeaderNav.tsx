import { CLINIC_INFO, TabId } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface HeaderNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  appointmentCount: number;
}

const NAV_ITEMS: { id: TabId; label: string; icon: string }[] = [
  { id: 'clinic-home', label: 'Home', icon: 'medical_services' },
  { id: 'laser-treatments', label: 'Laser Care', icon: 'radiology' },
  { id: 'book-consultation', label: 'Schedule', icon: 'calendar_month' },
  { id: 'patient-portal', label: 'Records', icon: 'clinical_notes' },
];

export function HeaderNav({ activeTab, onSelectTab, appointmentCount }: HeaderNavProps) {
  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 pt-safe bg-surface/90 backdrop-blur-xl border-b border-outline-variant/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop & Tablet 3-Zone Top Bar */}
          <div className="hidden md:flex items-center justify-between gap-8 h-16">
            <button
              type="button"
              onClick={() => onSelectTab('clinic-home')}
              className="flex items-center gap-3 text-left shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded-lg py-1 cursor-pointer"
            >
              <ClinicImage
                src={CLINIC_INFO.logoUrl}
                alt={CLINIC_INFO.name}
                className="h-9 w-9 object-contain shrink-0 rounded-lg"
                fallbackIcon="medical_services"
                fallbackTitle="PC"
              />
              <span className="text-base lg:text-lg font-extrabold tracking-tight text-primary whitespace-nowrap shrink-0">
                {CLINIC_INFO.name}
              </span>
            </button>

            <nav aria-label="Primary navigation" className="flex items-center gap-6 lg:gap-8">
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded ${
                      isActive
                        ? 'text-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {item.label}
                    {item.id === 'patient-portal' && appointmentCount > 0 ? (
                      <span className="ml-1.5 font-mono text-xs text-primary tabular-nums">
                        ({appointmentCount})
                      </span>
                    ) : null}
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-primary rounded-full"
                      />
                    ) : null}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={() => onSelectTab('book-consultation')}
                className="px-4 py-2.5 min-h-[40px] bg-primary text-on-primary text-sm font-semibold rounded-xl hover:bg-primary-container active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Book Appointment
              </button>
            </div>
          </div>

          {/* Mobile Compact Top App Bar */}
          <div className="flex md:hidden items-center justify-between gap-2 min-h-[60px] py-1.5">
            <button
              type="button"
              onClick={() => onSelectTab('clinic-home')}
              className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
            >
              <ClinicImage
                src={CLINIC_INFO.logoUrl}
                alt={CLINIC_INFO.name}
                className="h-8 w-8 object-contain shrink-0 rounded-lg"
                fallbackIcon="medical_services"
                fallbackTitle="PC"
              />
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-extrabold text-primary tracking-tight leading-tight truncate">
                  {CLINIC_INFO.name}
                </span>
                <span className="font-mono text-[11px] text-on-surface-variant font-medium truncate">
                  Open Mon–Sat · 9AM – 8:30PM
                </span>
              </div>
            </button>

            <div className="flex items-center gap-1.5 shrink-0">
              <a
                href={CLINIC_INFO.telHref}
                aria-label="Call Physio Care Pain and Laser Clinic"
                className="w-11 h-11 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">call</span>
              </a>
              <button
                type="button"
                onClick={() => onSelectTab('patient-portal')}
                aria-label="Open Patient Records"
                className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">person</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 pb-safe bg-surface/95 backdrop-blur-xl border-t border-outline-variant/25 shadow-[0_-2px_12px_rgba(19,27,46,0.06)]"
      >
        <div className="grid grid-cols-4 items-center h-16 px-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] rounded-xl transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-primary font-bold'
                    : 'text-on-surface-variant hover:text-on-surface font-medium'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[22px] ${
                    isActive ? 'material-symbols-filled' : ''
                  }`}
                >
                  {item.icon}
                </span>
                <span className="font-mono text-[11px] leading-tight whitespace-nowrap">
                  {item.label}
                </span>
                {item.id === 'patient-portal' && appointmentCount > 0 ? (
                  <span className="absolute top-1.5 right-4 w-4 h-4 rounded-full bg-primary text-on-primary font-mono text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {appointmentCount}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
