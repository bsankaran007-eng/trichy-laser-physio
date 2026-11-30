import {
  CLINIC_INFO,
  CORE_TREATMENTS,
  LASER_PROCESS_STEPS,
  TabId,
  TreatmentProtocol,
  VERIFIED_REVIEWS,
} from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface HomeViewProps {
  onSelectTab: (tab: TabId) => void;
  onInspectTreatment: (treatment: TreatmentProtocol) => void;
  onScheduleTreatment: (treatmentId: string) => void;
}

export function HomeView({
  onSelectTab,
  onInspectTreatment,
  onScheduleTreatment,
}: HomeViewProps) {
  const featuredReview = VERIFIED_REVIEWS[0];

  return (
    <div className="flex flex-col gap-6 lg:gap-10">
      {/* 1. Top Location & Doctor Availability Strip */}
      <section aria-label="Clinic location and availability">
        <div className="bg-surface-container-high rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined text-primary text-[18px] shrink-0">
              location_on
            </span>
            <p className="text-sm text-on-surface font-medium truncate">
              {CLINIC_INFO.shortAddress}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline font-mono text-xs text-on-surface-variant font-medium">
              {CLINIC_INFO.hours} ({CLINIC_INFO.hoursNote})
            </span>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-container-lowest text-emerald-700 shadow-sm">
              <span className="material-symbols-outlined text-[16px] text-emerald-600">
                check_circle
              </span>
              <span className="font-mono text-xs font-semibold">Doctor Available Today</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Hero + Visual Clinic Highlight Split (Stacked on mobile, 2-col items-stretch on lg+) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-5 sm:p-8 shadow-sm flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono font-semibold text-primary">
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]">bolt</span>
                Class-IV Advanced Laser Therapy
              </span>
              <span aria-hidden="true" className="text-outline-variant">
                ·
              </span>
              <span className="inline-flex items-center gap-1 text-tertiary">
                <span className="material-symbols-outlined text-[15px]">verified</span>
                ISO Certified Standards
              </span>
            </div>

            <h1 className="text-[26px] leading-[34px] sm:text-4xl sm:leading-[44px] lg:text-[42px] lg:leading-[50px] text-on-surface font-extrabold tracking-tight text-balance">
              Advanced Laser Therapy &amp; Fast, Lasting Pain Relief on 80 Feet Rd, Trichy
            </h1>

            <p className="text-base text-on-surface-variant leading-relaxed max-w-2xl">
              Non-surgical pain management for acute &amp; chronic joint pain, spine disorders,
              sciatica, and sports injuries with medical-grade laser precision at{' '}
              <span className="font-semibold text-on-surface">{CLINIC_INFO.name}</span>.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {/* Dual Hero Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={CLINIC_INFO.whatsappDefaultHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-4 bg-emerald-600 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-md hover:bg-emerald-700 active:scale-[0.98] transition-all duration-150"
              >
                <span className="material-symbols-outlined text-[20px]">chat</span>
                <span className="whitespace-nowrap">Book Appointment on WhatsApp</span>
              </a>

              <a
                href={CLINIC_INFO.telHref}
                className="w-full min-h-[48px] px-4 bg-surface-container-high text-primary rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-surface-container-highest active:scale-[0.98] transition-all duration-150"
              >
                <span className="material-symbols-outlined text-[20px]">call</span>
                <span className="whitespace-nowrap tabular-nums">
                  Call: {CLINIC_INFO.phoneDisplay}
                </span>
              </a>
            </div>

            {/* Quick Trust Highlights Strip */}
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <div className="bg-surface-container-low rounded-xl p-3 flex flex-col items-center text-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[20px]">healing</span>
                <span className="font-mono text-[11px] sm:text-xs text-on-surface-variant font-medium leading-tight">
                  No Surgery Required
                </span>
              </div>
              <div className="bg-surface-container-low rounded-xl p-3 flex flex-col items-center text-center gap-1.5">
                <span className="material-symbols-outlined text-tertiary text-[20px]">adjust</span>
                <span className="font-mono text-[11px] sm:text-xs text-on-surface-variant font-medium leading-tight">
                  Targeted Deep Relief
                </span>
              </div>
              <div className="bg-surface-container-low rounded-xl p-3 flex flex-col items-center text-center gap-1.5">
                <span className="material-symbols-outlined text-secondary text-[20px]">badge</span>
                <span className="font-mono text-[11px] sm:text-xs text-on-surface-variant font-medium leading-tight">
                  Certified Specialists
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Clinic Highlight Suite */}
        <div className="lg:col-span-5 bg-surface-container-lowest rounded-2xl p-3 shadow-sm flex flex-col">
          <div className="relative w-full h-56 sm:h-72 lg:h-full min-h-[220px] rounded-xl overflow-hidden">
            <ClinicImage
              src={CLINIC_INFO.suiteImageUrl}
              alt="Modern clinical physiotherapy room at Physio Care Pain and Laser Clinic in Trichy with Class-IV laser therapy equipment and sanitized treatment bed"
              className="w-full h-full object-cover"
              fallbackIcon="radiology"
              fallbackTitle={CLINIC_INFO.name}
              fallbackSubtitle="Sanitized, Dedicated Treatment Suites"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/85 via-on-surface/25 to-transparent flex items-end p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3 w-full text-white">
                <div className="flex flex-col">
                  <span className="font-mono text-xs text-secondary-fixed font-medium">
                    80 Feet Road Center · {CLINIC_INFO.name}
                  </span>
                  <span className="text-base sm:text-lg font-bold leading-snug mt-0.5">
                    Sanitized, Dedicated Treatment Suites
                  </span>
                </div>
                <span className="material-symbols-outlined text-[24px] text-white shrink-0">
                  check_circle
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trust Highlights Bar (1-col mobile, 3-col desktop) */}
      <section aria-label="Clinic trust highlights" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined material-symbols-filled text-amber-500 text-[26px]">
                star
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xl text-on-surface font-extrabold tabular-nums">4.9</span>
                <div className="flex text-amber-500" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <span
                      key={starIdx}
                      className="material-symbols-outlined material-symbols-filled text-[15px]"
                    >
                      star
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-sm text-on-surface-variant font-medium truncate">
                Google Reviews (80+ Verified)
              </span>
            </div>
          </div>
          <span className="font-mono text-xs text-emerald-700 font-semibold shrink-0">
            Top Rated
          </span>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-[26px]">
                radiology
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-base text-on-surface font-bold">
                Modern Laser Equipment
              </span>
              <span className="text-sm text-on-surface-variant truncate">
                Deep photobiomodulation &amp; FDA-cleared
              </span>
            </div>
          </div>
          <span className="font-mono text-sm text-primary font-bold tabular-nums shrink-0">
            905nm
          </span>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-full bg-secondary-container/60 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-secondary-container text-[26px]">
                sprint
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-base text-on-surface font-bold">
                Fast Mobility Recovery
              </span>
              <span className="text-sm text-on-surface-variant truncate">
                Noticeable relief within 3–5 sessions
              </span>
            </div>
          </div>
          <span className="text-xl text-secondary font-extrabold tabular-nums shrink-0">
            85%+
          </span>
        </div>
      </section>

      {/* 4. Core Treatments Section */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-primary font-bold tracking-wide">
              Clinical Focus
            </span>
            <h2 className="text-2xl sm:text-3xl text-on-surface font-extrabold tracking-tight">
              Specialized Clinical Treatments
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant max-w-2xl">
              Targeted protocols engineered for immediate pain reduction and lasting biomechanical
              restoration.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('laser-treatments')}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
          >
            <span>Explore all laser protocols</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CORE_TREATMENTS.map((item) => {
            const waUrl = `${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(item.whatsappText)}`;
            return (
              <article
                key={item.id}
                className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 hover:shadow-md transition-shadow duration-150"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl ${item.accentBg} flex items-center justify-center shrink-0`}
                    >
                      <span className={`material-symbols-outlined text-[22px] ${item.accentText}`}>
                        {item.icon}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-primary font-semibold">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg text-on-surface font-bold leading-snug pt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-outline-variant/20">
                  <button
                    type="button"
                    onClick={() => onInspectTreatment(item)}
                    className="font-mono text-xs text-on-surface-variant hover:text-primary font-medium text-left truncate cursor-pointer py-1"
                  >
                    {item.tags.join(' · ')}
                  </button>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-mono text-sm font-semibold inline-flex items-center gap-0.5 hover:text-primary-container whitespace-nowrap shrink-0 min-h-[36px] pl-2"
                  >
                    <span>Book</span>
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. How Laser Therapy Works (3-Step Visual Process) */}
      <section className="bg-surface-container-lowest rounded-2xl p-5 sm:p-8 shadow-sm flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-primary font-bold tracking-wide">
              Clinical Protocol
            </span>
            <h2 className="text-2xl sm:text-3xl text-on-surface font-extrabold tracking-tight">
              How Laser Therapy Works
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              A comfortable, non-surgical path to natural healing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onScheduleTreatment('laser-pain-therapy')}
            className="self-start sm:self-auto min-h-[44px] px-4 py-2 bg-surface-container-high text-primary rounded-xl text-sm font-semibold hover:bg-surface-container-highest transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Schedule Assessment
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {LASER_PROCESS_STEPS.map((stepItem) => (
            <div
              key={stepItem.step}
              className="flex items-start gap-3.5 p-4 bg-surface-container-low rounded-xl"
            >
              <div
                className={`w-10 h-10 rounded-full ${stepItem.bgClass} flex items-center justify-center font-mono text-sm font-bold shrink-0 tabular-nums`}
              >
                {stepItem.step}
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base text-on-surface font-bold leading-snug">
                    {stepItem.title}
                  </span>
                  {stepItem.badge ? (
                    <span className="font-mono text-xs text-emerald-700 font-semibold">
                      · {stepItem.badge}
                    </span>
                  ) : null}
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {stepItem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Patient Review Section & Hygiene Card */}
      <section className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-primary font-bold tracking-wide">
              Verified Results
            </span>
            <h2 className="text-2xl sm:text-3xl text-on-surface font-extrabold tracking-tight">
              Real Patient Experiences
            </h2>
          </div>
          <div className="flex items-center gap-1.5 bg-amber-50 px-3.5 py-1.5 rounded-xl shrink-0">
            <span className="material-symbols-outlined material-symbols-filled text-amber-500 text-[18px]">
              star
            </span>
            <span className="text-sm text-on-surface font-bold tabular-nums">4.9/5</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Featured Testimonial Card */}
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex text-amber-500" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <span
                    key={idx}
                    className="material-symbols-outlined material-symbols-filled text-[18px]"
                  >
                    star
                  </span>
                ))}
              </div>
              <span className="font-mono text-xs text-on-surface-variant font-medium">
                {featuredReview.dateLabel}
              </span>
            </div>

            <blockquote className="text-base sm:text-lg text-on-surface leading-relaxed">
              &ldquo;{featuredReview.quote}&rdquo;
            </blockquote>

            <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold text-sm shrink-0">
                  {featuredReview.reviewerInitial}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-on-surface font-bold">
                    {featuredReview.reviewerName}
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">
                    {featuredReview.locationCase}
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-emerald-600 text-[20px]">
                verified
              </span>
            </div>
          </div>

          {/* Right column on desktop: additional patient quote + hygiene card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-3 flex-1">
              <p className="text-sm text-on-surface leading-relaxed">
                &ldquo;{VERIFIED_REVIEWS[1].quote}&rdquo;
              </p>
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-on-surface">
                  {VERIFIED_REVIEWS[1].reviewerName}
                </span>
                <span className="font-mono text-on-surface-variant">
                  {VERIFIED_REVIEWS[1].locationCase}
                </span>
              </div>
            </div>

            <div className="bg-surface-container-high rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 shadow-sm">
              <div className="w-11 h-11 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">clean_hands</span>
              </div>
              <p className="text-sm text-on-surface leading-snug">
                <span className="font-bold text-primary">Spotless Clinic Environment:</span> Highly
                appreciated by patients for attentive staff, private therapy cubicles, and gentle
                bedside care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Clinic Details & Location Block */}
      <section className="bg-surface-container-lowest rounded-2xl p-5 sm:p-8 shadow-sm flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-xl sm:text-2xl text-on-surface font-extrabold tracking-tight">
              {CLINIC_INFO.name}
            </h2>
            <span className="font-mono text-xs sm:text-sm text-primary font-semibold">
              {CLINIC_INFO.shortTagline}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-700 font-semibold">
            <span className="material-symbols-outlined text-[16px]">schedule</span>
            <span>Open Today</span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Map View */}
          <div className="lg:col-span-6 relative w-full h-52 sm:h-64 lg:h-auto min-h-[220px] rounded-xl overflow-hidden shadow-inner">
            <ClinicImage
              src={CLINIC_INFO.mapImageUrl}
              alt="Location map of Physio Care Pain and Laser Clinic on 80 Feet Road, Thillai Nagar, Tiruchirappalli"
              className="w-full h-full object-cover"
              fallbackIcon="pin_drop"
              fallbackTitle={CLINIC_INFO.name}
              fallbackSubtitle="E:48/2, 10th Cross, 80 Feet Rd, Trichy"
            />
            <div className="absolute bottom-3 left-3 bg-surface-container-lowest/95 backdrop-blur-md px-3.5 py-2 rounded-xl flex items-center gap-2 shadow-sm">
              <span className="material-symbols-outlined text-primary text-[18px]">near_me</span>
              <span className="font-mono text-xs text-on-surface font-semibold">
                80 Feet Road, Trichy
              </span>
            </div>
          </div>

          {/* Address, Hours, Phone & Action Buttons */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-[22px] shrink-0 mt-0.5">
                  pin_drop
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm sm:text-base text-on-surface font-semibold">
                    {CLINIC_INFO.address}
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">
                    Landmark: {CLINIC_INFO.landmark}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-[22px] shrink-0">
                  schedule
                </span>
                <span className="text-sm sm:text-base text-on-surface font-medium">
                  {CLINIC_INFO.hours}{' '}
                  <span className="text-on-surface-variant font-mono text-xs">
                    ({CLINIC_INFO.hoursNote})
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-[22px] shrink-0">
                  call
                </span>
                <a
                  href={CLINIC_INFO.telHref}
                  className="text-base text-primary font-extrabold hover:underline tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={CLINIC_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-4 bg-surface-container text-on-surface rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-surface-container-high transition-colors"
              >
                <span className="material-symbols-outlined text-[18px] text-primary">
                  directions
                </span>
                <span>Get Directions</span>
              </a>

              <a
                href={CLINIC_INFO.telHref}
                className="min-h-[48px] px-4 bg-primary text-on-primary rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">call</span>
                <span>Call Clinic</span>
              </a>
            </div>
          </div>
        </div>

        <footer className="pt-4 border-t border-outline-variant/25 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="font-mono text-xs text-on-surface-variant">
            {CLINIC_INFO.name} © 2026. Providing evidence-based physiotherapy and pain relief in
            Trichy.
          </p>
          <a
            href={CLINIC_INFO.whatsappDefaultHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-emerald-700 font-semibold hover:underline"
          >
            Book Appointment on WhatsApp →
          </a>
        </footer>
      </section>
    </div>
  );
}
