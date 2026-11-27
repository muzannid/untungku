import type {
  AuditEntry,
  Expense,
  KpiSet,
  OcrRow,
  OcrScreenshot,
  Profile,
  SeriesPoint,
  Ticket,
  Timeframe,
  TrendPoint,
  UploadItem,
  VendorAccount,
} from '../types';

export const DEMO_DATE = 'Friday, 27 Nov 2026';
export const DEMO_DATE_SHORT = '27 Nov 2026';

export const VENDOR_PROFILE: Profile = {
  businessName: 'Warung Nasi Lemak Kak Ani',
  ownerName: 'Ani Binti Hassan',
  email: 'ani.hassan@gmail.com',
  ssmNumber: '202403198421 (PG0541298-K)',
  phone: '+60 12-489 3310',
  location: 'Tapak Penjaja Sungai Dua, 11700 Gelugor, Pulau Pinang',
  initials: 'AN',
};

export const OPENING_FLOAT = 150;
export const COUNTED_CASH = 480;
export const OCR_DIGITAL_SALES = 295.5;

export const SEED_EXPENSES: Expense[] = [
  {
    id: 1,
    item: 'Ayam Segar & Santan (Pasar Gelugor)',
    category: 'Raw Ingredients',
    time: '07:15 AM',
    amount: 85,
    synced: true,
  },
  {
    id: 2,
    item: 'Bungkus Nasi & Plastik Sudu',
    category: 'Packaging',
    time: '09:40 AM',
    amount: 24.5,
    synced: false,
  },
  {
    id: 3,
    item: 'Ais Batu & Gas Refill',
    category: 'Utilities',
    time: '11:05 AM',
    amount: 32.5,
    synced: false,
  },
];

export const SEED_AUDIT: AuditEntry[] = [
  {
    id: 1,
    action: 'LOCK',
    reason: 'Daily closing completed and locked after physical cash count.',
    actor: 'Ani Binti Hassan',
    timestamp: '25 Nov 2026 · 10:03 PM',
  },
  {
    id: 2,
    action: 'REOPEN',
    reason: 'Missed RM 12.00 cash purchase for extra daun pisang at 11:30 AM.',
    actor: 'Ani Binti Hassan',
    timestamp: '26 Nov 2026 · 09:14 PM',
  },
  {
    id: 3,
    action: 'LOCK',
    reason: 'Reconciled and re-locked after audit review.',
    actor: 'Ani Binti Hassan',
    timestamp: '26 Nov 2026 · 10:02 PM',
  },
];

export const OCR_SCREENSHOTS: OcrScreenshot[] = [
  { id: 1, name: 'IMG_2481.PNG', rows: 3, status: 'processed' },
  { id: 2, name: 'IMG_2482.PNG', rows: 3, status: 'duplicate' },
  { id: 3, name: 'IMG_2483.PNG', rows: 4, status: 'overlap' },
  { id: 4, name: 'IMG_2484.PNG', rows: 2, status: 'processed' },
];

export const SEED_UPLOADS: UploadItem[] = [
  {
    id: 1,
    name: 'IMG_2481.PNG',
    size: 512_400,
    source: 'gallery',
    status: 'ready',
    uploadedAt: '02:12 PM',
  },
  {
    id: 2,
    name: 'IMG_2482.PNG',
    size: 486_700,
    source: 'gallery',
    status: 'duplicate',
    uploadedAt: '02:12 PM',
  },
  {
    id: 3,
    name: 'IMG_2483.PNG',
    size: 601_200,
    source: 'camera',
    status: 'duplicate',
    uploadedAt: '02:12 PM',
  },
  {
    id: 4,
    name: 'IMG_2484.PNG',
    size: 455_900,
    source: 'camera',
    status: 'ready',
    uploadedAt: '02:12 PM',
  },
];

export const SEED_OCR_ROWS: OcrRow[] = [
  {
    id: 1,
    channel: 'DuitNow QR',
    reference: 'DN202611270841',
    time: '08:41 AM',
    amount: 14.5,
    confidence: 98,
    status: 'auto',
  },
  {
    id: 2,
    channel: "Touch 'n Go",
    reference: 'TNG9938120411',
    time: '09:15 AM',
    amount: 22,
    confidence: 95,
    status: 'auto',
  },
  {
    id: 3,
    channel: 'MAE QR',
    reference: 'MAE7741029384',
    time: '10:03 AM',
    amount: 18.5,
    confidence: 82,
    status: 'review',
  },
  {
    id: 4,
    channel: 'DuitNow QR',
    reference: 'DN202611270841',
    time: '08:41 AM',
    amount: 14.5,
    confidence: 98,
    status: 'rejected',
    note: 'Duplicate blocked — Tier-1 pHash (Hamming distance 2 ≤ 5)',
  },
  {
    id: 5,
    channel: 'DuitNow QR',
    reference: 'DN202611271120',
    time: '11:20 AM',
    amount: 31,
    confidence: 96,
    status: 'auto',
  },
  {
    id: 6,
    channel: 'DuitNow QR',
    reference: 'DN202611271204',
    time: '12:04 PM',
    amount: 26.5,
    confidence: 97,
    status: 'auto',
  },
  {
    id: 7,
    channel: 'DuitNow QR',
    reference: 'DN202611271120',
    time: '11:20 AM',
    amount: 31,
    confidence: 96,
    status: 'rejected',
    note: 'Overlapping scroll row skipped — Tier-2 SHA-256 match',
  },
];

export const DAILY_SERIES: SeriesPoint[] = [
  { label: '8 AM', revenue: 78, digital: 32 },
  { label: '9 AM', revenue: 96.5, digital: 45 },
  { label: '10 AM', revenue: 64, digital: 28 },
  { label: '11 AM', revenue: 88.5, digital: 40 },
  { label: '12 PM', revenue: 112, digital: 58 },
  { label: '1 PM', revenue: 74.5, digital: 34 },
  { label: '2 PM', revenue: 52, digital: 26 },
  { label: '3 PM', revenue: 60, digital: 32.5 },
];

export const WEEKLY_SERIES: SeriesPoint[] = [
  { label: 'Mon', revenue: 520, expenses: 160, digital: 240 },
  { label: 'Tue', revenue: 610, expenses: 195, digital: 300 },
  { label: 'Wed', revenue: 580, expenses: 210, digital: 285 },
  { label: 'Thu', revenue: 690, expenses: 230, digital: 350 },
  { label: 'Fri', revenue: 625.5, expenses: 142, digital: 295.5 },
  { label: 'Sat', revenue: 780, expenses: 290, digital: 380 },
  { label: 'Sun', revenue: 574.5, expenses: 257.5, digital: 260.5 },
];

export const MONTHLY_SERIES: SeriesPoint[] = [
  { label: 'W1', revenue: 4380, expenses: 1484.5, digital: 2111 },
  { label: 'W2', revenue: 4210, expenses: 1390, digital: 2040 },
  { label: 'W3', revenue: 4650, expenses: 1560, digital: 2310 },
  { label: 'W4', revenue: 4580, expenses: 1685.5, digital: 2252.2 },
];

export const KPI_SETS: Record<Timeframe, KpiSet> = {
  Daily: {
    grossSales: 625.5,
    netProfit: 483.5,
    margin: 77.3,
    qrShare: 47.2,
    expenses: 142,
    cashSales: 330,
    digitalSales: 295.5,
    deltas: { gross: 8.2, net: 5.4, qr: 2.1, expenses: -3.2 },
  },
  Weekly: {
    grossSales: 4380,
    netProfit: 2895.5,
    margin: 66.1,
    qrShare: 48.2,
    expenses: 1484.5,
    cashSales: 2269,
    digitalSales: 2111,
    deltas: { gross: 12.4, net: 9.8, qr: 1.6, expenses: 4.3 },
  },
  Monthly: {
    grossSales: 17820,
    netProfit: 11700,
    margin: 65.7,
    qrShare: 48.9,
    expenses: 6120,
    cashSales: 9106.8,
    digitalSales: 8713.2,
    deltas: { gross: 15.2, net: 11.4, qr: 2.8, expenses: 6.1 },
  },
};

export const SERIES_BY_TIMEFRAME: Record<Timeframe, SeriesPoint[]> = {
  Daily: DAILY_SERIES,
  Weekly: WEEKLY_SERIES,
  Monthly: MONTHLY_SERIES,
};

export const TELEMETRY_KPIS = {
  latencyMs: 142,
  uploads: 1248,
  errorRate: 0.8,
  autoAcceptRate: 92.4,
  correctionRate: 7.6,
  vendorsTotal: 26,
  vendorsActive: 25,
  vendorsDisabled: 1,
};

export const ACCURACY_TREND: TrendPoint[] = [
  { label: '21 Nov', value: 89.1 },
  { label: '22 Nov', value: 90.4 },
  { label: '23 Nov', value: 91.2 },
  { label: '24 Nov', value: 90.8 },
  { label: '25 Nov', value: 92 },
  { label: '26 Nov', value: 91.6 },
  { label: '27 Nov', value: 92.4 },
];

export const LATENCY_TREND: TrendPoint[] = [
  { label: '08:00', value: 132 },
  { label: '10:00', value: 148 },
  { label: '12:00', value: 162 },
  { label: '14:00', value: 138 },
  { label: '16:00', value: 142 },
];

export const SEED_TICKETS: Ticket[] = [
  {
    id: 'TKT-106',
    vendorId: 'V-024',
    subject: 'Offline sync queue delay on weak 4G',
    date: '27 Nov 2026',
    status: 'new',
  },
  {
    id: 'TKT-105',
    vendorId: 'V-019',
    subject: 'MAE dark mode screenshot low contrast',
    date: '27 Nov 2026',
    status: 'new',
  },
  {
    id: 'TKT-104',
    vendorId: 'V-012',
    subject: 'SSM number alignment on A4 PDF header',
    date: '26 Nov 2026',
    status: 'in_progress',
  },
  {
    id: 'TKT-103',
    vendorId: 'V-031',
    subject: 'OCR bounding boxes misaligned on curved receipts',
    date: '26 Nov 2026',
    status: 'in_progress',
  },
  {
    id: 'TKT-102',
    vendorId: 'V-007',
    subject: 'Password reset link expired before use',
    date: '25 Nov 2026',
    status: 'resolved',
  },
  {
    id: 'TKT-101',
    vendorId: 'V-022',
    subject: 'Duplicate Touch n Go screenshot wrongly blocked',
    date: '24 Nov 2026',
    status: 'resolved',
  },
];

export const SEED_VENDORS: VendorAccount[] = [
  { id: 'USR-019', name: 'Warung Nasi Lemak Kak Ani', owner: 'Ani Binti Hassan', district: 'Gelugor, Penang', joined: '12 Jan 2026', active: true },
  { id: 'USR-020', name: 'Gerai Char Koay Teow Abang Din', owner: 'Din Bin Osman', district: 'Bayan Lepas, Penang', joined: '18 Jan 2026', active: true },
  { id: 'USR-021', name: 'Air Balang Cikgu Zul', owner: 'Zulkifli Bin Ramli', district: 'Sungai Dua, Penang', joined: '24 Jan 2026', active: true },
  { id: 'USR-022', name: 'Nasi Kerabu Mak Timah', owner: 'Timah Binti Said', district: 'Kubang Kerian, Kelantan', joined: '03 Feb 2026', active: true },
  { id: 'USR-023', name: 'Wantan Mee Ah Seng', owner: 'Tan Ah Seng', district: 'Ipoh, Perak', joined: '09 Feb 2026', active: true },
  { id: 'USR-024', name: 'Laksa Kak Ros', owner: 'Rosnani Binti Ahmad', district: 'Kuching, Sarawak', joined: '16 Feb 2026', active: true },
  { id: 'USR-025', name: 'Satay Pak Mail', owner: 'Ismail Bin Yusof', district: 'Kajang, Selangor', joined: '21 Feb 2026', active: true },
  { id: 'USR-026', name: 'Kuih Muih Kak Yati', owner: 'Yati Binti Hamid', district: 'Johor Bahru, Johor', joined: '27 Feb 2026', active: true },
  { id: 'USR-027', name: 'Mee Goreng Mamak Ravi', owner: 'Ravi Chandran', district: 'Klang, Selangor', joined: '04 Mar 2026', active: true },
  { id: 'USR-028', name: 'Nasi Kandar Salam', owner: 'Abdul Salam Bin Kadir', district: 'George Town, Penang', joined: '10 Mar 2026', active: true },
  { id: 'USR-029', name: 'Roti Canai Pak Long', owner: 'Long Bin Ibrahim', district: 'Alor Setar, Kedah', joined: '16 Mar 2026', active: true },
  { id: 'USR-030', name: 'Bak Kut Teh Ah Hock', owner: 'Lee Ah Hock', district: 'Klang, Selangor', joined: '22 Mar 2026', active: true },
  { id: 'USR-031', name: 'Apam Balik Kak Minah', owner: 'Minah Binti Jusoh', district: 'Kota Bharu, Kelantan', joined: '28 Mar 2026', active: false },
  { id: 'USR-032', name: 'Cendol Pulut Pak Samad', owner: 'Samad Bin Ali', district: 'Melaka Tengah, Melaka', joined: '02 Apr 2026', active: true },
  { id: 'USR-033', name: 'Ikan Bakar Tanjung', owner: 'Hassan Bin Omar', district: 'Bagan Lalang, Selangor', joined: '08 Apr 2026', active: true },
  { id: 'USR-034', name: 'Nasi Ayam Kak Lina', owner: 'Lina Binti Samad', district: 'Seremban, Negeri Sembilan', joined: '14 Apr 2026', active: true },
  { id: 'USR-035', name: 'Popiah Basah Mak Ngah', owner: 'Ngah Binti Musa', district: 'Taiping, Perak', joined: '20 Apr 2026', active: true },
  { id: 'USR-036', name: 'Kway Teow Soup Ah Kau', owner: 'Wong Ah Kau', district: 'Ipoh, Perak', joined: '26 Apr 2026', active: true },
  { id: 'USR-037', name: 'Nasi Dagang Kak Pah', owner: 'Pah Binti Zakaria', district: 'Kuala Terengganu, Terengganu', joined: '01 May 2026', active: true },
  { id: 'USR-038', name: 'Tandoori Corner Baljit', owner: 'Baljit Singh', district: 'Shah Alam, Selangor', joined: '07 May 2026', active: true },
  { id: 'USR-039', name: 'Murtabak Pak Din', owner: 'Din Bin Hassan', district: 'Sungai Petani, Kedah', joined: '13 May 2026', active: true },
  { id: 'USR-040', name: 'Sate Kajang Haji Samuri', owner: 'Samuri Bin Yasin', district: 'Kajang, Selangor', joined: '19 May 2026', active: true },
  { id: 'USR-041', name: 'Nasi Campur Mak Cik Rose', owner: 'Rose Binti Ismail', district: 'Kuantan, Pahang', joined: '25 May 2026', active: true },
  { id: 'USR-042', name: 'Chu Char Ah Meng', owner: 'Tan Ah Meng', district: 'Skudai, Johor', joined: '31 May 2026', active: true },
  { id: 'USR-043', name: 'Laksa Sarawak Kak Nana', owner: 'Nana Binti Awang', district: 'Miri, Sarawak', joined: '06 Jun 2026', active: true },
  { id: 'USR-044', name: 'Pisang Goreng Kak Wati', owner: 'Wati Binti Salleh', district: 'Kota Kinabalu, Sabah', joined: '12 Jun 2026', active: true },
];

export const EXPENSE_CATEGORIES = [
  'Raw Ingredients',
  'Packaging',
  'Utilities',
  'Miscellaneous',
] as const;

export function sumExpenses(expenses: Expense[]): number {
  return round2(expenses.reduce((total, expense) => total + expense.amount, 0));
}

export function acceptedOcrTotal(rows: OcrRow[]): number {
  return round2(
    rows
      .filter((row) => row.status !== 'rejected')
      .reduce((total, row) => total + row.amount, 0),
  );
}

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
