export type Zone = {
  id: string;
  label: string;
  kind: "care" | "critical" | "supply" | "front";
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  color: "blue" | "teal" | "crimson" | "amber" | "violet";
  metric: string;
  sub: string;
  beds?: { rows: number; cols: number };
};

export const zones: Zone[] = [
  {
    id: "reception",
    label: "Reception & Triage",
    kind: "front",
    x: -4.6, z: -3.1, w: 4.4, d: 2.4, h: 0.7,
    color: "blue",
    metric: "38s avg. check-in",
    sub: "12 in queue · 4 counters open",
  },
  {
    id: "emergency",
    label: "Emergency Bay",
    kind: "critical",
    x: 0.5, z: -3.2, w: 4.6, d: 2.2, h: 1.05,
    color: "crimson",
    metric: "9 / 14 bays",
    sub: "2 red-tag · 1 ambulance inbound",
    beds: { rows: 2, cols: 5 },
  },
  {
    id: "ot",
    label: "Operating Theatres",
    kind: "critical",
    x: 5.1, z: -3.1, w: 3.4, d: 2.4, h: 1.35,
    color: "violet",
    metric: "3 / 5 in use",
    sub: "OT-2 turnover · sterile",
  },
  {
    id: "ward-a",
    label: "General Ward A",
    kind: "care",
    x: -4.6, z: 0.2, w: 4.0, d: 2.8, h: 0.55,
    color: "teal",
    metric: "42 / 48 beds",
    sub: "6 discharges pending",
    beds: { rows: 3, cols: 6 },
  },
  {
    id: "icu",
    label: "Intensive Care",
    kind: "critical",
    x: -0.3, z: 0.1, w: 3.4, d: 2.4, h: 1.2,
    color: "crimson",
    metric: "11 / 16 beds",
    sub: "4 ventilators active",
    beds: { rows: 2, cols: 4 },
  },
  {
    id: "pharmacy",
    label: "Pharmacy",
    kind: "supply",
    x: 3.6, z: 0.2, w: 2.6, d: 2.4, h: 0.95,
    color: "amber",
    metric: "2,140 SKUs",
    sub: "23 low-stock · 5 critical",
  },
  {
    id: "blood",
    label: "Blood Bank",
    kind: "supply",
    x: 6.5, z: 0.3, w: 2.2, d: 2.0, h: 1.5,
    color: "crimson",
    metric: "412 units",
    sub: "O− below safety floor",
  },
  {
    id: "radiology",
    label: "Radiology",
    kind: "care",
    x: -4.5, z: 3.5, w: 3.6, d: 2.2, h: 0.85,
    color: "blue",
    metric: "17 scans queued",
    sub: "MRI-1 · CT-2 online",
  },
  {
    id: "lab",
    label: "Laboratory",
    kind: "care",
    x: -0.5, z: 3.6, w: 3.2, d: 2.0, h: 0.7,
    color: "teal",
    metric: "96 samples",
    sub: "14 AI-summarised today",
  },
  {
    id: "maternity",
    label: "Maternity",
    kind: "care",
    x: 3.2, z: 3.5, w: 3.0, d: 2.2, h: 1.05,
    color: "violet",
    metric: "8 / 12 beds",
    sub: "2 deliveries scheduled",
    beds: { rows: 2, cols: 4 },
  },
  {
    id: "billing",
    label: "Billing & Records",
    kind: "front",
    x: 6.5, z: 3.5, w: 2.2, d: 2.2, h: 0.6,
    color: "blue",
    metric: "158 open bills",
    sub: "31 insurance holds",
  },
];

export const zoneHex: Record<Zone["color"], string> = {
  blue: "var(--c-blue)",
  teal: "var(--c-teal)",
  crimson: "var(--c-crimson)",
  amber: "var(--c-amber)",
  violet: "var(--c-violet)",
};
