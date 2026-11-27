import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react';
import type { ReactNode } from 'react';

import {
  COUNTED_CASH,
  OCR_DIGITAL_SALES,
  OPENING_FLOAT,
  SEED_AUDIT,
  SEED_EXPENSES,
  SEED_OCR_ROWS,
  SEED_TICKETS,
  SEED_UPLOADS,
  SEED_VENDORS,
  VENDOR_PROFILE,
  acceptedOcrTotal,
  round2,
  sumExpenses,
} from '../data/untungkuMockData';
import type {
  AuditEntry,
  DayStatus,
  Expense,
  ExpenseCategory,
  OcrRow,
  Profile,
  Ticket,
  ToastMessage,
  ToastTone,
  UploadItem,
  UploadStatus,
  VendorAccount,
} from '../types';
import { nowTime } from '../utils/format';

const STORAGE_KEY = 'untungku.demo.v2';
const STORAGE_VERSION = 2;

interface DemoState {
  signedIn: boolean;
  profile: Profile;
  online: boolean;
  dayStatus: DayStatus;
  dayOpenedAt: string | null;
  dayClosedAt: string | null;
  openingFloat: number;
  countedCash: number;
  digitalSales: number;
  expenses: Expense[];
  audit: AuditEntry[];
  ocrRows: OcrRow[];
  ocrCommitted: boolean;
  ocrCommittedAt: string | null;
  ocrShowBoxes: boolean;
  ocrShowGrayscale: boolean;
  uploads: UploadItem[];
  paymentProofs: UploadItem[];
  tickets: Ticket[];
  vendors: VendorAccount[];
}

type Action =
  | { type: 'SIGN_IN'; email: string }
  | { type: 'SIGN_OUT' }
  | { type: 'SAVE_PROFILE'; profile: Profile }
  | { type: 'START_DAY'; value: number }
  | { type: 'CLOSE_DAY'; reason: string }
  | { type: 'START_NEW_DAY' }
  | { type: 'SET_FLOAT'; value: number }
  | { type: 'SET_COUNTED'; value: number }
  | { type: 'TOGGLE_ONLINE' }
  | { type: 'ADD_EXPENSE'; item: string; category: ExpenseCategory; amount: number }
  | { type: 'DELETE_EXPENSE'; id: number }
  | { type: 'OCR_UPDATE_AMOUNT'; id: number; amount: number }
  | { type: 'OCR_ACCEPT'; id: number }
  | { type: 'OCR_ADD_MANUAL'; channel: string; reference: string; amount: number }
  | { type: 'OCR_COMMIT' }
  | { type: 'OCR_TOGGLE_BOXES' }
  | { type: 'OCR_TOGGLE_GRAYSCALE' }
  | { type: 'REOPEN_DAY'; reason: string }
  | { type: 'ADD_UPLOADS'; items: UploadItem[] }
  | { type: 'REMOVE_UPLOAD'; id: number }
  | { type: 'SET_UPLOAD_STATUS'; id: number; status: UploadStatus }
  | { type: 'PROCESS_UPLOADS' }
  | { type: 'ADD_PROOFS'; items: UploadItem[] }
  | { type: 'REMOVE_PROOF'; id: number }
  | { type: 'ADVANCE_TICKET'; id: string }
  | { type: 'TOGGLE_VENDOR'; id: string }
  | { type: 'RESET' };

function auditStamp(): string {
  const date = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  return `${date} · ${nowTime()}`;
}

function seedState(): DemoState {
  return {
    signedIn: false,
    profile: VENDOR_PROFILE,
    online: false,
    dayStatus: 'open',
    dayOpenedAt: '06:45 AM',
    dayClosedAt: null,
    openingFloat: OPENING_FLOAT,
    countedCash: COUNTED_CASH,
    digitalSales: OCR_DIGITAL_SALES,
    expenses: SEED_EXPENSES.map((expense) => ({ ...expense })),
    audit: SEED_AUDIT.map((entry) => ({ ...entry })),
    ocrRows: SEED_OCR_ROWS.map((row) => ({ ...row })),
    ocrCommitted: false,
    ocrCommittedAt: null,
    ocrShowBoxes: true,
    ocrShowGrayscale: false,
    uploads: SEED_UPLOADS.map((item) => ({ ...item })),
    paymentProofs: [],
    tickets: SEED_TICKETS.map((ticket) => ({ ...ticket })),
    vendors: SEED_VENDORS.map((vendor) => ({ ...vendor })),
  };
}

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'SIGN_IN':
      return { ...state, signedIn: true, profile: { ...state.profile, email: action.email } };

    case 'SIGN_OUT':
      return { ...state, signedIn: false };

    case 'SAVE_PROFILE':
      return { ...state, profile: { ...action.profile } };

    case 'START_DAY':
      return {
        ...state,
        dayStatus: 'open',
        dayOpenedAt: nowTime(),
        dayClosedAt: null,
        openingFloat: round2(action.value),
        audit: [
          {
            id: Date.now(),
            action: 'NOTE',
            reason: `Day opened with an opening float of RM ${action.value.toFixed(2)}.`,
            actor: state.profile.ownerName,
            timestamp: auditStamp(),
          },
          ...state.audit,
        ],
      };

    case 'CLOSE_DAY':
      return {
        ...state,
        dayStatus: 'closed',
        dayClosedAt: nowTime(),
        audit: [
          {
            id: Date.now(),
            action: 'LOCK',
            reason: action.reason,
            actor: state.profile.ownerName,
            timestamp: auditStamp(),
          },
          ...state.audit,
        ],
      };

    case 'START_NEW_DAY':
      return {
        ...state,
        dayStatus: 'not_started',
        dayOpenedAt: null,
        dayClosedAt: null,
        openingFloat: 0,
        countedCash: 0,
        digitalSales: 0,
        expenses: [],
        uploads: [],
        paymentProofs: [],
        ocrRows: [],
        ocrCommitted: false,
        ocrCommittedAt: null,
      };

    case 'SET_FLOAT':
      return { ...state, openingFloat: round2(action.value) };

    case 'SET_COUNTED':
      return { ...state, countedCash: round2(action.value) };

    case 'TOGGLE_ONLINE':
      return {
        ...state,
        online: !state.online,
        expenses: state.expenses.map((expense, index) =>
          !state.online
            ? { ...expense, synced: true }
            : { ...expense, synced: index < state.expenses.length - 2 ? true : false },
        ),
      };

    case 'ADD_EXPENSE':
      return {
        ...state,
        expenses: [
          {
            id: Date.now(),
            item: action.item,
            category: action.category,
            time: nowTime(),
            amount: round2(action.amount),
            synced: state.online,
          },
          ...state.expenses,
        ],
      };

    case 'DELETE_EXPENSE':
      return { ...state, expenses: state.expenses.filter((expense) => expense.id !== action.id) };

    case 'OCR_UPDATE_AMOUNT':
      return {
        ...state,
        ocrCommitted: false,
        ocrRows: state.ocrRows.map((row) =>
          row.id === action.id ? { ...row, amount: round2(action.amount) } : row,
        ),
      };

    case 'OCR_ACCEPT':
      return {
        ...state,
        ocrCommitted: false,
        ocrRows: state.ocrRows.map((row) =>
          row.id === action.id ? { ...row, status: 'auto' } : row,
        ),
      };

    case 'OCR_ADD_MANUAL':
      return {
        ...state,
        ocrCommitted: false,
        ocrRows: [
          ...state.ocrRows,
          {
            id: Date.now(),
            channel: action.channel,
            reference: action.reference.trim() || 'MANUAL-ENTRY',
            time: nowTime(),
            amount: round2(action.amount),
            confidence: 100,
            status: 'auto',
            note: 'Manual fallback entry',
          },
        ],
      };

    case 'OCR_COMMIT': {
      const total = acceptedOcrTotal(state.ocrRows);
      return {
        ...state,
        digitalSales: total,
        ocrCommitted: true,
        ocrCommittedAt: nowTime(),
      };
    }

    case 'OCR_TOGGLE_BOXES':
      return { ...state, ocrShowBoxes: !state.ocrShowBoxes };

    case 'OCR_TOGGLE_GRAYSCALE':
      return { ...state, ocrShowGrayscale: !state.ocrShowGrayscale };

    case 'REOPEN_DAY':
      return {
        ...state,
        dayStatus: 'open',
        dayClosedAt: null,
        audit: [
          {
            id: Date.now(),
            action: 'REOPEN',
            reason: action.reason,
            actor: state.profile.ownerName,
            timestamp: auditStamp(),
          },
          ...state.audit,
        ],
      };

    case 'ADD_UPLOADS': {
      const existingNames = new Set(state.uploads.map((item) => item.name));
      const next = action.items.map((item) =>
        existingNames.has(item.name) ? { ...item, status: 'duplicate' as const } : item,
      );
      return { ...state, uploads: [...state.uploads, ...next] };
    }

    case 'REMOVE_UPLOAD':
      return { ...state, uploads: state.uploads.filter((item) => item.id !== action.id) };

    case 'SET_UPLOAD_STATUS':
      return {
        ...state,
        uploads: state.uploads.map((item) =>
          item.id === action.id ? { ...item, status: action.status } : item,
        ),
      };

    case 'PROCESS_UPLOADS': {
      const queued = state.uploads.filter((item) => item.status === 'queued');
      if (queued.length === 0) return state;

      const samples = [
        { channel: 'DuitNow QR', amount: 18, confidence: 96 },
        { channel: "Touch 'n Go", amount: 24.5, confidence: 94 },
        { channel: 'MAE QR', amount: 12, confidence: 88 },
        { channel: 'GrabPay', amount: 31.5, confidence: 97 },
      ];
      const stamp = Date.now();

      const newRows: OcrRow[] = queued.map((item, index) => {
        const sample = samples[index % samples.length];
        return {
          id: stamp + index,
          channel: sample.channel,
          reference: `UP${String(stamp).slice(-6)}${index + 1}`,
          time: nowTime(),
          amount: sample.amount,
          confidence: sample.confidence,
          status: sample.confidence >= 90 ? 'auto' : 'review',
          note: `Extracted from ${item.name}`,
        };
      });

      return {
        ...state,
        ocrCommitted: false,
        uploads: state.uploads.map((item) =>
          item.status === 'queued' ? { ...item, status: 'ready' } : item,
        ),
        ocrRows: [...state.ocrRows, ...newRows],
      };
    }

    case 'ADD_PROOFS': {
      const existingNames = new Set(state.paymentProofs.map((item) => item.name));
      const next = action.items.map((item) =>
        existingNames.has(item.name) ? { ...item, status: 'duplicate' as const } : item,
      );
      return { ...state, paymentProofs: [...state.paymentProofs, ...next] };
    }

    case 'REMOVE_PROOF':
      return {
        ...state,
        paymentProofs: state.paymentProofs.filter((item) => item.id !== action.id),
      };

    case 'ADVANCE_TICKET':
      return {
        ...state,
        tickets: state.tickets.map((ticket) =>
          ticket.id === action.id
            ? {
                ...ticket,
                status:
                  ticket.status === 'new'
                    ? 'in_progress'
                    : ticket.status === 'in_progress'
                      ? 'resolved'
                      : 'new',
              }
            : ticket,
        ),
      };

    case 'TOGGLE_VENDOR':
      return {
        ...state,
        vendors: state.vendors.map((vendor) =>
          vendor.id === action.id ? { ...vendor, active: !vendor.active } : vendor,
        ),
      };

    case 'RESET':
      return seedState();

    default:
      return state;
  }
}

function loadState(): DemoState {
  if (typeof window === 'undefined') return seedState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw) as { version?: number; state?: DemoState };
    if (!parsed || parsed.version !== STORAGE_VERSION || !parsed.state) return seedState();
    const seed = seedState();
    return {
      ...seed,
      ...parsed.state,
      profile: { ...VENDOR_PROFILE, ...parsed.state.profile },
      uploads: parsed.state.uploads ?? [],
      paymentProofs: parsed.state.paymentProofs ?? [],
    };
  } catch {
    return seedState();
  }
}

interface UntungKuContextValue {
  state: DemoState;
  totalExpenses: number;
  netCashSales: number;
  netProfit: number;
  ocrTotal: number;
  pendingCount: number;
  queuedUploads: number;
  dayLocked: boolean;
  toast: ToastMessage | null;
  notify: (message: string, tone?: ToastTone) => void;
  dismissToast: () => void;
  signIn: (email: string) => void;
  signOut: () => void;
  saveProfile: (profile: Profile) => void;
  startDay: (value: number) => void;
  closeDay: (reason: string) => void;
  startNewDay: () => void;
  setOpeningFloat: (value: number) => void;
  setCountedCash: (value: number) => void;
  toggleOnline: () => void;
  addExpense: (item: string, category: ExpenseCategory, amount: number) => void;
  deleteExpense: (id: number) => void;
  updateOcrAmount: (id: number, amount: number) => void;
  acceptOcrRow: (id: number) => void;
  addManualOcrRow: (channel: string, reference: string, amount: number) => void;
  commitOcr: () => void;
  toggleOcrBoxes: () => void;
  toggleOcrGrayscale: () => void;
  reopenDay: (reason: string) => void;
  addUploads: (items: UploadItem[]) => void;
  removeUpload: (id: number) => void;
  setUploadStatus: (id: number, status: UploadStatus) => void;
  processUploads: () => void;
  addProofs: (items: UploadItem[]) => void;
  removeProof: (id: number) => void;
  advanceTicket: (id: string) => void;
  toggleVendor: (id: string) => void;
  resetDemo: () => void;
}

const UntungKuContext = createContext<UntungKuContextValue | null>(null);

export function UntungKuProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      const persistable = {
        ...state,
        uploads: state.uploads.map((item) => ({ ...item, previewUrl: undefined })),
        paymentProofs: state.paymentProofs.map((item) => ({ ...item, previewUrl: undefined })),
      };
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ version: STORAGE_VERSION, state: persistable }),
      );
    } catch {
      // Storage may be unavailable in private mode; the demo still works in-memory.
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const notify = useCallback((message: string, tone: ToastTone = 'success') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  const value = useMemo<UntungKuContextValue>(() => {
    const totalExpenses = sumExpenses(state.expenses);
    const netCashSales = round2(state.countedCash - state.openingFloat);
    const netProfit = round2(netCashSales + state.digitalSales - totalExpenses);
    const ocrTotal = acceptedOcrTotal(state.ocrRows);
    const pendingCount = state.expenses.filter((expense) => !expense.synced).length;
    const queuedUploads = state.uploads.filter(
      (item) => item.status === 'queued' || item.status === 'processing',
    ).length;

    return {
      state,
      totalExpenses,
      netCashSales,
      netProfit,
      ocrTotal,
      pendingCount,
      queuedUploads,
      dayLocked: state.dayStatus === 'closed',
      toast,
      notify,
      dismissToast: () => setToast(null),
      signIn: (email) => dispatch({ type: 'SIGN_IN', email }),
      signOut: () => dispatch({ type: 'SIGN_OUT' }),
      saveProfile: (profile) => dispatch({ type: 'SAVE_PROFILE', profile }),
      startDay: (value) => dispatch({ type: 'START_DAY', value }),
      closeDay: (reason) => dispatch({ type: 'CLOSE_DAY', reason }),
      startNewDay: () => dispatch({ type: 'START_NEW_DAY' }),
      setOpeningFloat: (value) => dispatch({ type: 'SET_FLOAT', value }),
      setCountedCash: (value) => dispatch({ type: 'SET_COUNTED', value }),
      toggleOnline: () => dispatch({ type: 'TOGGLE_ONLINE' }),
      addExpense: (item, category, amount) =>
        dispatch({ type: 'ADD_EXPENSE', item, category, amount }),
      deleteExpense: (id) => dispatch({ type: 'DELETE_EXPENSE', id }),
      updateOcrAmount: (id, amount) => dispatch({ type: 'OCR_UPDATE_AMOUNT', id, amount }),
      acceptOcrRow: (id) => dispatch({ type: 'OCR_ACCEPT', id }),
      addManualOcrRow: (channel, reference, amount) =>
        dispatch({ type: 'OCR_ADD_MANUAL', channel, reference, amount }),
      commitOcr: () => dispatch({ type: 'OCR_COMMIT' }),
      toggleOcrBoxes: () => dispatch({ type: 'OCR_TOGGLE_BOXES' }),
      toggleOcrGrayscale: () => dispatch({ type: 'OCR_TOGGLE_GRAYSCALE' }),
      reopenDay: (reason) => dispatch({ type: 'REOPEN_DAY', reason }),
      addUploads: (items) => dispatch({ type: 'ADD_UPLOADS', items }),
      removeUpload: (id) => dispatch({ type: 'REMOVE_UPLOAD', id }),
      setUploadStatus: (id, status) => dispatch({ type: 'SET_UPLOAD_STATUS', id, status }),
      processUploads: () => dispatch({ type: 'PROCESS_UPLOADS' }),
      addProofs: (items) => dispatch({ type: 'ADD_PROOFS', items }),
      removeProof: (id) => dispatch({ type: 'REMOVE_PROOF', id }),
      advanceTicket: (id) => dispatch({ type: 'ADVANCE_TICKET', id }),
      toggleVendor: (id) => dispatch({ type: 'TOGGLE_VENDOR', id }),
      resetDemo: () => {
        dispatch({ type: 'RESET' });
        notify('Demo data reset to the seeded 27 Nov 2026 snapshot.', 'info');
      },
    };
  }, [state, toast, notify]);

  return <UntungKuContext.Provider value={value}>{children}</UntungKuContext.Provider>;
}

export function useUntungKu(): UntungKuContextValue {
  const context = useContext(UntungKuContext);
  if (!context) {
    throw new Error('useUntungKu must be used inside <UntungKuProvider>.');
  }
  return context;
}
