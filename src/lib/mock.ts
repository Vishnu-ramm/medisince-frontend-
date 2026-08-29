import {
  Activity,
  Baby,
  Bed,
  BriefcaseMedical,
  CalendarCheck,
  ClipboardList,
  CreditCard,
  Droplets,
  FlaskConical,
  HeartPulse,
  Microscope,
  Package,
  Pill,
  Scan,
  Shield,
  Stethoscope,
  Syringe,
  UserRound,
  Users,
} from "lucide-react";

export const personas = [
  {
    id: "admin",
    role: "Administrator",
    tag: "Command & control",
    icon: Shield,
    accent: "var(--c-blue)",
    blurb:
      "Full-estate oversight: staffing, occupancy, revenue and compliance in one governed console.",
    modules: [
      "Role & permission matrix",
      "Department KPI board",
      "Bed / OT allocation",
      "Audit trail & compliance",
      "Revenue and billing ledger",
    ],
    stat: { label: "Modules", value: "18" },
  },
  {
    id: "doctor",
    role: "Doctor",
    tag: "Clinical cockpit",
    icon: Stethoscope,
    accent: "var(--c-teal)",
    blurb:
      "Longitudinal patient timelines, AI-summarised reports and one-tap e-prescribing.",
    modules: [
      "Patient timeline & EMR",
      "AI report summariser",
      "e-Prescription pad",
      "Lab & imaging orders",
      "OT schedule sync",
    ],
    stat: { label: "Avg. chart time", value: "-42%" },
  },
  {
    id: "nurse",
    role: "Nurse",
    tag: "Ward flow",
    icon: Syringe,
    accent: "var(--c-violet)",
    blurb:
      "Shift-aware task queues, vitals capture and medication rounds with escalation alerts.",
    modules: [
      "Vitals capture",
      "Medication rounds",
      "Bed transfer requests",
      "Shift handover notes",
      "Critical alert escalation",
    ],
    stat: { label: "Tasks / shift", value: "64" },
  },
  {
    id: "reception",
    role: "Receptionist",
    tag: "Front desk",
    icon: ClipboardList,
    accent: "var(--c-amber)",
    blurb:
      "Zero-friction registration, live doctor availability and queue-token orchestration.",
    modules: [
      "Patient registration",
      "Appointment booking",
      "Queue & token display",
      "Insurance pre-check",
      "Visitor pass issue",
    ],
    stat: { label: "Check-in", value: "38s" },
  },
  {
    id: "pharmacist",
    role: "Pharmacist",
    tag: "Inventory intelligence",
    icon: Pill,
    accent: "var(--c-blue)",
    blurb:
      "Batch-level stock, expiry forecasting and interaction checks before dispensing.",
    modules: [
      "Batch & expiry tracker",
      "Auto-reorder thresholds",
      "Drug interaction check",
      "Dispense & counsel log",
      "Supplier reconciliation",
    ],
    stat: { label: "SKUs live", value: "2,140" },
  },
  {
    id: "patient",
    role: "Patient",
    tag: "Care companion",
    icon: UserRound,
    accent: "var(--c-crimson)",
    blurb:
      "A calm personal portal: reports, diet plans, reminders and an always-on health assistant.",
    modules: [
      "Appointment self-booking",
      "Reports & AI summaries",
      "AI diet planner",
      "Medication reminders",
      "Bill & insurance view",
    ],
    stat: { label: "Portal NPS", value: "71" },
  },
] as const;

export const aiPanels = [
  {
    id: "assistant",
    title: "AI Health Assistant",
    icon: HeartPulse,
    accent: "var(--c-teal)",
    line: "Triage-aware conversation",
    body: "Symptom triage, department routing and follow-up nudges — grounded in the patient's own record, never generic advice.",
    bullets: ["Symptom triage", "Department routing", "Follow-up nudges"],
    sample: [
      { who: "patient", text: "Sharp chest tightness after climbing stairs." },
      { who: "ai", text: "Flagging cardiology · priority 2. Booking ECG slot 11:40." },
    ],
  },
  {
    id: "diet",
    title: "AI Diet Planner",
    icon: FlaskConical,
    accent: "var(--c-blue)",
    line: "Condition-aware nutrition",
    body: "Builds weekly meal frames from diagnosis, labs and allergens, then syncs them to the ward kitchen roster.",
    bullets: ["Renal / diabetic frames", "Allergen guardrails", "Kitchen sync"],
    sample: [
      { who: "patient", text: "Type 2 diabetes, lactose intolerant." },
      { who: "ai", text: "1,800 kcal · 42g fibre · dairy-free swaps applied." },
    ],
  },
  {
    id: "summary",
    title: "AI Report Summariser",
    icon: Microscope,
    accent: "var(--c-violet)",
    line: "Ten pages → ten seconds",
    body: "Condenses labs, radiology and discharge notes into a clinician view and a plain-language patient view.",
    bullets: ["Delta vs. last visit", "Abnormal flagging", "Dual-tone output"],
    sample: [
      { who: "patient", text: "CBC + LFT panel, 9 pages." },
      { who: "ai", text: "2 values out of range · ALT ↑ 68 U/L · trend improving." },
    ],
  },
] as const;

export const bloodStages = [
  { key: "available", label: "Available", value: 412, color: "var(--c-teal)" },
  { key: "reserved", label: "Reserved", value: 96, color: "var(--c-amber)" },
  { key: "issued", label: "Issued", value: 58, color: "var(--c-blue)" },
  { key: "transfused", label: "Transfused", value: 231, color: "var(--c-crimson)" },
] as const;

export const bloodGroups = [
  { group: "O+", units: 118, capacity: 140 },
  { group: "A+", units: 94, capacity: 130 },
  { group: "B+", units: 76, capacity: 120 },
  { group: "AB+", units: 31, capacity: 60 },
  { group: "O-", units: 22, capacity: 70 },
  { group: "A-", units: 18, capacity: 55 },
  { group: "B-", units: 14, capacity: 50 },
  { group: "AB-", units: 9, capacity: 40 },
];

export const dashboardStats = [
  {
    id: "patients",
    label: "Active patients",
    value: 1284,
    delta: "+6.2%",
    up: true,
    icon: Users,
    accent: "var(--c-blue)",
    foot: "across 6 departments",
  },
  {
    id: "appointments",
    label: "Appointments today",
    value: 342,
    delta: "+11.4%",
    up: true,
    icon: CalendarCheck,
    accent: "var(--c-teal)",
    foot: "87 awaiting check-in",
  },
  {
    id: "beds",
    label: "Available beds",
    value: 76,
    delta: "-4 since 08:00",
    up: false,
    icon: Bed,
    accent: "var(--c-violet)",
    foot: "of 420 total",
  },
  {
    id: "stock",
    label: "Low-stock items",
    value: 23,
    delta: "5 critical",
    up: false,
    icon: Package,
    accent: "var(--c-amber)",
    foot: "auto-reorder armed",
  },
  {
    id: "blood",
    label: "Blood alerts",
    value: 4,
    delta: "O- below floor",
    up: false,
    icon: Droplets,
    accent: "var(--c-crimson)",
    foot: "2 donor drives queued",
  },
  {
    id: "bills",
    label: "Pending bills",
    value: 158,
    delta: "₹ 42.6L",
    up: true,
    icon: CreditCard,
    accent: "var(--c-blue)",
    foot: "31 insurance holds",
  },
] as const;

export const admissionsSeries = [
  38, 44, 41, 56, 62, 55, 68, 74, 66, 81, 88, 79, 94, 102, 96,
];

export const departmentLoad = [
  { name: "Cardiology", load: 86, icon: HeartPulse },
  { name: "Emergency", load: 94, icon: Activity },
  { name: "Orthopaedics", load: 61, icon: Scan },
  { name: "Paediatrics", load: 48, icon: Baby },
  { name: "General med.", load: 72, icon: BriefcaseMedical },
];

export const activityFeed = [
  { time: "09:41", text: "OT-2 turnover complete · sterilised", tone: "teal" },
  { time: "09:37", text: "Blood unit B+ #4821 issued to Ward C", tone: "crimson" },
  { time: "09:29", text: "Amoxicillin 500mg crossed reorder floor", tone: "amber" },
  { time: "09:18", text: "AI summariser cleared 14 lab reports", tone: "violet" },
  { time: "09:04", text: "ICU bed 07 released · cleaning queued", tone: "blue" },
] as const;
