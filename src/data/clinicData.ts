export type TabId = 'clinic-home' | 'laser-treatments' | 'book-consultation' | 'patient-portal';

export interface TreatmentProtocol {
  id: string;
  title: string;
  badge: string;
  category: 'spine' | 'joints' | 'sports';
  icon: string;
  accentBg: string;
  accentText: string;
  summary: string;
  tags: string[];
  wavelength: string;
  sessionDuration: string;
  typicalSessions: string;
  clinicalApproach: string[];
  idealFor: string[];
  whatsappText: string;
}

export interface ReviewItem {
  id: string;
  reviewerInitial: string;
  reviewerName: string;
  locationCase: string;
  quote: string;
  rating: number;
  dateLabel: string;
}

export interface AppointmentRecord {
  id: string;
  patientName: string;
  phone: string;
  treatmentId: string;
  treatmentTitle: string;
  dateISO: string;
  dateDisplay: string;
  timeSlot: string;
  notes: string;
  status: 'Confirmed' | 'Completed' | 'Rescheduled';
  createdAt: string;
}

export interface PainLogEntry {
  id: string;
  dateLabel: string;
  painScore: number;
  mobilityScore: number;
  note: string;
}

export interface ExerciseTask {
  id: string;
  title: string;
  frequency: string;
  duration: string;
  targetArea: string;
  completed: boolean;
}

export const CLINIC_INFO = {
  name: 'Physio Care Pain and Laser Clinic',
  shortTagline: "Trichy's Premier Laser Physiotherapy Center",
  address: 'E:48/2, 10th Cross, 80 Feet Rd, Tiruchirappalli (Trichy), Tamil Nadu',
  shortAddress: '80 Feet Rd, Thillai Nagar area, Trichy',
  landmark: 'Easily accessible with ample parking on 80 Feet Road',
  hours: 'Mon – Sat: 9:00 AM – 8:30 PM',
  hoursNote: 'Sun by Appt',
  phoneDisplay: '099945 39505',
  telHref: 'tel:+919994539505',
  whatsappBase: 'https://wa.me/919994539505',
  whatsappDefaultHref:
    'https://wa.me/919994539505?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Physio%20Care%20Pain%20and%20Laser%20Clinic.',
  mapsHref:
    'https://maps.google.com/?q=Physio+Care+Pain+and+Laser+Clinic+80+Feet+Road+Tiruchirappalli',
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDAhPzpJhup96O8NRc-Re0V0yLcLvcgQgAiRymog1TXQslQgwJPTF4HjoyK5ULzIk4B7bkAKCJSFplcV6zXsjGG-vuBAKdm-fuSlaO7_og9L_JNlvVqWXrGaHuxvgJIt2pYHjH16GZaoiyftrGw3n2tRH9n9OEnnBYYf-Mp2N1flqDShsrM74zCTm3sov8OTHX0QxmfzrSuOZ_IO1K14v6ihOjZYtEIuN9VaFWJZg',
  suiteImageUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDBwCEet0lzXGgWSN1kuVAq-zN9oPAA1YlKdvOAX3nXsdVjYw-jDVQ35HrfWBQ64NvVcWykVXmYBTCfhyLLIvPgzQee7XZefdt3BgAdajynXzirlSX8Su5o3ZTC3qWIZCJkyT90O2pujpRtUF01nlXwlRIE804HmWlx082JHw2jXkFfPnEGq5HQPtEI6W8zWoGsQsPTLmgp2_LJCNT7rV7Q8LUjEc4cW16hGPEk5A',
  mapImageUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBuCcc9SA07AK-DtBkAHXUaW-2dPFG_GvsFAGOnaOogFZ7_igbA0bHpVA9IY4mf24O7O-i86mEmBIWTZxE2NF6xqv5Ra24l_VYJHdeEnQHvugSUOiIhG6ukZfShbRel3jQyP9tKevpFrHb-rwlbyt7ElPZYdks6BxXQGMuHPpCXAUsiCH-cAJJ6yCmsLdp85aYDM4q3TSvRSh9B14jI9-q36dl6zT9Uyz9XuI-tag',
} as const;

export const CORE_TREATMENTS: TreatmentProtocol[] = [
  {
    id: 'laser-pain-therapy',
    title: 'Advanced Laser Pain Therapy',
    badge: 'Rapid Relief',
    category: 'joints',
    icon: 'flare',
    accentBg: 'bg-primary-fixed',
    accentText: 'text-primary',
    summary:
      'High-intensity photobiomodulation for deep-seated joint inflammation, arthritis, tendonitis, and acute nerve pain.',
    tags: ['Arthritis', 'Nerve Pain'],
    wavelength: '905nm Class-IV',
    sessionDuration: '20 – 25 mins',
    typicalSessions: '3 – 6 sessions',
    clinicalApproach: [
      'Precision 905nm photon delivery penetrating up to 10cm into inflamed joint capsules.',
      'Stimulates cellular ATP synthesis to accelerate soft-tissue and neural repair.',
      'Completely painless, needle-free warmth without skin irritation or downtime.',
    ],
    idealFor: ['Osteoarthritis', 'Plantar Fasciitis', 'Cervical Neuralgia', 'Tendonitis'],
    whatsappText: 'I am interested in Advanced Laser Pain Therapy at Physio Care Pain and Laser Clinic.',
  },
  {
    id: 'slip-disc-sciatica',
    title: 'Slip Disc & Sciatica Care',
    badge: 'Targeted Spine',
    category: 'spine',
    icon: 'accessibility_new',
    accentBg: 'bg-surface-container-high',
    accentText: 'text-tertiary',
    summary:
      'Targeted non-invasive decompression, radiating leg pain relief, and personalized lumbar spine stabilization routines.',
    tags: ['Disc Bulge', 'Sciatica'],
    wavelength: '905nm + Decompression',
    sessionDuration: '30 – 40 mins',
    typicalSessions: '5 – 8 sessions',
    clinicalApproach: [
      'Deep lumbar laser analgesia to calm compressed sciatic nerve roots.',
      'Controlled segmental spinal decompression to relieve intervertebral disc pressure.',
      'Guided core bracing and ergonomic posture retraining to prevent flare-ups.',
    ],
    idealFor: ['L4–L5 / L5–S1 Disc Bulge', 'Radiating Sciatica', 'Acute Back Spasm', 'Spondylosis'],
    whatsappText: 'I am interested in Slip Disc and Sciatica Care at Physio Care Pain and Laser Clinic.',
  },
  {
    id: 'shoulder-knee-rehab',
    title: 'Shoulder & Knee Rehab',
    badge: 'Mobility First',
    category: 'joints',
    icon: 'sports_gymnastics',
    accentBg: 'bg-secondary-fixed',
    accentText: 'text-secondary',
    summary:
      'Frozen shoulder mobilization, rotator cuff repair protocols, and knee osteoarthritis pain relief without cortisone injections.',
    tags: ['Frozen Shoulder', 'Knee OA'],
    wavelength: '905nm + Manual Therapy',
    sessionDuration: '35 – 45 mins',
    typicalSessions: '4 – 8 sessions',
    clinicalApproach: [
      'Thermal laser softening of fibrotic shoulder capsule adhesions before gentle mobilization.',
      'Synovial inflammation reduction in arthritic knees to make stair climbing comfortable.',
      'Progressive rotator cuff and vastus medialis strengthening for joint stability.',
    ],
    idealFor: ['Frozen Shoulder', 'Rotator Cuff Tear', 'Knee Osteoarthritis', 'Post-Op Stiffness'],
    whatsappText: 'I am interested in Shoulder and Knee Rehab at Physio Care Pain and Laser Clinic.',
  },
  {
    id: 'sports-muscle-recovery',
    title: 'Sports & Muscle Recovery',
    badge: 'Athletic Recovery',
    category: 'sports',
    icon: 'fitness_center',
    accentBg: 'bg-primary-fixed',
    accentText: 'text-primary',
    summary:
      'Athletic sprains, ligament recovery, trigger point release, and rapid return-to-sport biomechanical reconditioning.',
    tags: ['Sprains', 'Trigger Points'],
    wavelength: '905nm + Myofascial',
    sessionDuration: '30 mins',
    typicalSessions: '3 – 5 sessions',
    clinicalApproach: [
      'Rapid hematoma and edema clearance for ankle sprains and hamstring strains.',
      'Myofascial trigger-point release paired with laser micro-circulation enhancement.',
      'Sport-specific neuromuscular proprioception drills for safe return to play.',
    ],
    idealFor: ['ACL / MCL Rehab', 'Ankle Sprains', 'Tennis Elbow', 'Muscle Trigger Points'],
    whatsappText: 'I am interested in Sports and Muscle Recovery at Physio Care Pain and Laser Clinic.',
  },
];

export const EXTRA_LASER_PROTOCOLS: TreatmentProtocol[] = [
  {
    id: 'cervical-neck-relief',
    title: 'Cervical Neck & Posture Care',
    badge: 'Desk & Spine',
    category: 'spine',
    icon: 'psychology',
    accentBg: 'bg-tertiary-fixed',
    accentText: 'text-tertiary',
    summary:
      'Targeted relief for cervical spondylosis, tech-neck stiffness, and radiating arm tingling caused by nerve compression.',
    tags: ['Cervical Pain', 'Posture'],
    wavelength: '905nm Cervical',
    sessionDuration: '25 – 30 mins',
    typicalSessions: '4 – 6 sessions',
    clinicalApproach: [
      'Gentle sub-occipital release and deep paraspinal laser anti-inflammatory therapy.',
      'Deep neck flexor activation to restore natural cervical curvature.',
      'Workstation ergonomic coaching for lasting relief during long screen hours.',
    ],
    idealFor: ['Cervical Spondylosis', 'Tech Neck', 'Tension Headaches', 'Brachialgia'],
    whatsappText: 'I am interested in Cervical Neck and Posture Care at Physio Care Pain and Laser Clinic.',
  },
  {
    id: 'post-fracture-stiffness',
    title: 'Post-Fracture & Surgical Rehab',
    badge: 'Functional Recovery',
    category: 'sports',
    icon: 'healing',
    accentBg: 'bg-surface-container-high',
    accentText: 'text-primary',
    summary:
      'Structured joint range-of-motion restoration and scar tissue remodeling following plaster removal or orthopedic surgery.',
    tags: ['ROM Recovery', 'Post-Op'],
    wavelength: '905nm + Mobilization',
    sessionDuration: '40 mins',
    typicalSessions: '6 – 10 sessions',
    clinicalApproach: [
      'Photobiomodulation to soften peri-articular scar adhesions and ease swelling.',
      'Pain-free passive to active-assisted range-of-motion progression.',
      'Load-bearing gait and grip retraining milestones tracked each week.',
    ],
    idealFor: ['Post-Cast Stiffness', 'Total Knee Replacement', 'Wrist Fracture Rehab', 'Scar Pain'],
    whatsappText: 'I am interested in Post-Fracture and Surgical Rehab at Physio Care Pain and Laser Clinic.',
  },
];

export const LASER_PROCESS_STEPS = [
  {
    step: '01',
    title: 'In-depth Assessment & Diagnosis',
    description:
      'Comprehensive physical evaluation, postural screening, and pinpointing precise neuromuscular inflammation points.',
    badge: '',
    bgClass: 'bg-primary text-on-primary',
  },
  {
    step: '02',
    title: 'Deep-Penetrating Laser Therapy',
    description:
      'Therapeutic photon wavelengths penetrate up to 10cm into damaged tissue, releasing cellular ATP and providing soothing warmth.',
    badge: 'Zero Pain',
    bgClass: 'bg-tertiary text-on-tertiary',
  },
  {
    step: '03',
    title: 'Guided Mobility & Strengthening',
    description:
      'Supervised progressive joint stabilization exercises to restore natural motion patterns and permanently prevent recurrence.',
    badge: '',
    bgClass: 'bg-secondary text-on-secondary',
  },
];

export const VERIFIED_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    reviewerInitial: 'K',
    reviewerName: 'Karthikeyan S.',
    locationCase: 'Trichy Resident · Back Spasm Case',
    quote:
      'Within a few sessions, my pain reduced and mobility improved. The doctor carefully diagnosed my severe back spasm and the laser therapy provided immediate relief without any injections.',
    rating: 5,
    dateLabel: 'Verified Google Review',
  },
  {
    id: 'rev-2',
    reviewerInitial: 'M',
    reviewerName: 'Meenakshi R.',
    locationCase: 'Thillai Nagar · Frozen Shoulder',
    quote:
      'I could barely lift my right arm for four months. After five Class-IV laser and mobilization sessions on 80 Feet Road, my shoulder movement is nearly back to normal.',
    rating: 5,
    dateLabel: 'Verified Google Review',
  },
  {
    id: 'rev-3',
    reviewerInitial: 'V',
    reviewerName: 'Vigneshwaran P.',
    locationCase: 'Cantonment, Trichy · Sciatica Relief',
    quote:
      'Very clean, spotless therapy cubicles and zero waiting time when booked ahead. The radiating pain down my leg settled dramatically in the first week.',
    rating: 5,
    dateLabel: 'Verified Google Review',
  },
];

export const TIME_SLOTS = {
  Morning: ['09:30 AM', '10:30 AM', '11:30 AM', '12:15 PM'],
  Afternoon: ['02:30 PM', '03:30 PM', '04:30 PM'],
  Evening: ['05:30 PM', '06:30 PM', '07:15 PM', '08:00 PM'],
};

export const INITIAL_PAIN_LOGS: PainLogEntry[] = [
  {
    id: 'log-1',
    dateLabel: 'Session 1 · Baseline',
    painScore: 8,
    mobilityScore: 42,
    note: 'Acute lumbar stiffness with pain radiating while standing.',
  },
  {
    id: 'log-2',
    dateLabel: 'Session 2 · Day 3',
    painScore: 6,
    mobilityScore: 60,
    note: 'Warmth from 905nm laser eased morning muscle spasm.',
  },
  {
    id: 'log-3',
    dateLabel: 'Session 3 · Day 6',
    painScore: 3,
    mobilityScore: 82,
    note: 'Walked 20 minutes comfortably; started core stabilization.',
  },
];

export const INITIAL_EXERCISES: ExerciseTask[] = [
  {
    id: 'ex-1',
    title: 'Gentle Lumbar Pelvic Tilts',
    frequency: '2x daily · 10 reps',
    duration: '5 mins',
    targetArea: 'Lower Spine',
    completed: true,
  },
  {
    id: 'ex-2',
    title: 'McKenzie Prone Press-Up Hold',
    frequency: '3x daily · 8 reps',
    duration: '6 mins',
    targetArea: 'Disc Decompression',
    completed: false,
  },
  {
    id: 'ex-3',
    title: 'Isometric Quadriceps & Glute Bridge',
    frequency: '1x evening · 12 reps',
    duration: '8 mins',
    targetArea: 'Joint Stability',
    completed: false,
  },
];
