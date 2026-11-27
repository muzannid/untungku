export type ScreenId = 1 | 2 | 3 | 4 | 5 | 6;

export type ExpenseCategory = 'Raw Ingredients' | 'Packaging' | 'Utilities' | 'Miscellaneous';

export type TicketStatus = 'new' | 'in_progress' | 'resolved';

export type OcrRowStatus = 'auto' | 'review' | 'rejected';

export type ToastTone = 'success' | 'warning' | 'danger' | 'info';

export type Timeframe = 'Daily' | 'Weekly' | 'Monthly';

export type DayStatus = 'not_started' | 'open' | 'closed';

export type UploadSource = 'camera' | 'files' | 'gallery' | 'drive' | 'paste';

export type UploadStatus = 'queued' | 'processing' | 'ready' | 'duplicate';

export interface UploadItem {
  id: number;
  name: string;
  size: number;
  source: UploadSource;
  status: UploadStatus;
  previewUrl?: string;
  uploadedAt: string;
  channel?: string;
}


export interface Profile {
  businessName: string;
  ownerName: string;
  email: string;
  ssmNumber: string;
  phone: string;
  location: string;
  initials: string;
}

export interface Expense {
  id: number;
  item: string;
  category: ExpenseCategory;
  time: string;
  amount: number;
  synced: boolean;
}

export interface AuditEntry {
  id: number;
  action: 'LOCK' | 'REOPEN' | 'NOTE';
  reason: string;
  actor: string;
  timestamp: string;
}

export interface OcrRow {
  id: number;
  channel: string;
  reference: string;
  time: string;
  amount: number;
  confidence: number;
  status: OcrRowStatus;
  note?: string;
}

export interface OcrScreenshot {
  id: number;
  name: string;
  rows: number;
  status: 'processed' | 'duplicate' | 'overlap';
}

export interface Ticket {
  id: string;
  vendorId: string;
  subject: string;
  date: string;
  status: TicketStatus;
}

export interface VendorAccount {
  id: string;
  name: string;
  owner: string;
  district: string;
  joined: string;
  active: boolean;
}

export interface SeriesPoint {
  label: string;
  revenue: number;
  expenses?: number;
  digital?: number;
}

export interface KpiSet {
  grossSales: number;
  netProfit: number;
  margin: number;
  qrShare: number;
  expenses: number;
  cashSales: number;
  digitalSales: number;
  deltas: {
    gross: number;
    net: number;
    qr: number;
    expenses: number;
  };
}

export interface TrendPoint {
  label: string;
  value: number;
}

export interface ToastMessage {
  id: number;
  message: string;
  tone: ToastTone;
}
