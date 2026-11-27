import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  ChevronDown,
  Layers,
  Plus,
  ScanLine,
  ScanText,
  ShieldCheck,
  Smartphone,
  Upload,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import {
  Card,
  Pill,
  SectionTitle,
  Toggle,
  inputClass,
  labelClass,
  primaryButtonClass,
  secondaryButtonClass,
} from '../components/ui';
import { useUntungKu } from '../context/UntungKuContext';
import { DEMO_DATE } from '../data/untungkuMockData';
import type { OcrRow } from '../types';
import { cn, formatRM, parseAmount } from '../utils/format';

function EditableRow({ row }: { row: OcrRow }) {
  const { updateOcrAmount, acceptOcrRow, notify } = useUntungKu();
  const [draft, setDraft] = useState(row.amount.toFixed(2));
  const review = row.status === 'review';

  useEffect(() => {
    setDraft(row.amount.toFixed(2));
  }, [row.amount]);

  return (
    <div
      className={cn(
        'flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 transition',
        review ? 'border-amber-300 bg-amber-50/80' : 'border-slate-200 bg-white',
      )}
    >
      {/* Left: Channel, Confidence Pill & Ref/Time */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <p className="truncate text-[11px] font-extrabold text-slate-900">{row.channel}</p>
          <Pill
            tone={review ? 'amber' : 'emerald'}
            className="shrink-0 px-1.5 py-0 text-[9px] leading-4"
            dot
          >
            {review ? `Review ${row.confidence}%` : `${row.confidence}%`}
          </Pill>
        </div>
        <p className="truncate font-mono text-[9px] text-slate-400">
          {row.reference} · {row.time}
        </p>
      </div>

      {/* Right: Inline Accept Button (if review) + Compact RM Input */}
      <div className="flex shrink-0 items-center gap-1.5">
        {review ? (
          <button
            type="button"
            onClick={() => {
              acceptOcrRow(row.id);
              notify(`${row.channel} accepted manually at ${formatRM(row.amount)}.`);
            }}
            className="rounded-md bg-amber-600 px-2 py-1 text-[9px] font-bold text-white transition hover:bg-amber-700"
          >
            Accept
          </button>
        ) : null}

        <div className="relative w-[92px]">
          <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 font-mono text-[9px] font-bold text-slate-400">
            RM
          </span>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={() => {
              const value = parseAmount(draft);
              updateOcrAmount(row.id, value);
              notify(
                `${row.channel} amount updated to ${formatRM(value)}.`,
                review ? 'warning' : 'info',
              );
            }}
            inputMode="decimal"
            aria-label={`${row.channel} amount`}
            className={cn(
              'h-8 w-full rounded-md border bg-white pl-7 pr-1.5 text-right font-mono text-[11px] font-bold tabular-nums outline-none transition',
              review
                ? 'border-amber-400 text-amber-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20'
                : 'border-slate-200 text-slate-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20',
            )}
          />
        </div>
      </div>
    </div>
  );
}

export function OcrPipelinePage() {
  const {
    state,
    ocrTotal,
    queuedUploads,
    commitOcr,
    toggleOcrBoxes,
    toggleOcrGrayscale,
    addManualOcrRow,
    notify,
  } = useUntungKu();
  const navigate = useNavigate();

  const [showAllRows, setShowAllRows] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const [manualChannel, setManualChannel] = useState('DuitNow QR');
  const [manualRef, setManualRef] = useState('');
  const [manualAmount, setManualAmount] = useState('');

  const acceptedRows = state.ocrRows.filter((row) => row.status !== 'rejected');
  const rejectedRows = state.ocrRows.filter((row) => row.status === 'rejected');
  const sourceRows = acceptedRows.slice(0, 4);
  const visibleRows = showAllRows ? acceptedRows : acceptedRows.slice(0, 4);
  const reviewCount = acceptedRows.filter((row) => row.status === 'review').length;

  const handleManualAdd = () => {
    const value = parseAmount(manualAmount);
    if (value <= 0) {
      notify('Enter a manual amount greater than RM 0.00.', 'danger');
      return;
    }
    addManualOcrRow(manualChannel, manualRef, value);
    notify(`Manual fallback row added — ${formatRM(value)}.`, 'info');
    setManualAmount('');
    setManualRef('');
    setManualOpen(false);
  };

  return (
    <AppShell activeScreen={3} showBottomNav>
      <div className="mx-auto w-full max-w-6xl px-4 py-4 lg:px-8 lg:py-6">
        <PageHeader
          title="Bulk OCR Verification"
          subtitle={`${DEMO_DATE} · DuitNow QR, Touch 'n Go, MAE and GrabPay screenshots`}
          actions={
            <Pill tone="blue" dot>
              {state.uploads.length} screenshots · 4.2s
            </Pill>
          }
        />

        <Card className="mb-3 border-emerald-200 bg-emerald-50/50">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-extrabold text-slate-900">Add more screenshots</p>
              <p className="mt-0.5 text-[10px] font-medium text-slate-500">
                {state.uploads.length} file{state.uploads.length === 1 ? '' : 's'} in this batch ·{' '}
                {queuedUploads} queued for OCR
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              <button
                type="button"
                onClick={() => navigate('/preview/upload')}
                className={cn(primaryButtonClass, 'min-h-[40px] px-3 text-[11px]')}
              >
                <Camera className="h-3.5 w-3.5" />
                Take Photo
              </button>
              <button
                type="button"
                onClick={() => navigate('/preview/upload')}
                className={cn(secondaryButtonClass, 'min-h-[40px] px-3 text-[11px]')}
              >
                <Upload className="h-3.5 w-3.5" />
                Choose Files
              </button>
            </div>
          </div>
        </Card>

        <div className="grid gap-3 lg:grid-cols-[1.15fr_1fr]">
          <Card>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  Batch summary
                </p>
                <p className="mt-1 text-sm font-extrabold text-slate-900">
                  {state.uploads.length} screenshots uploaded · processed in 4.2s
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                  Target window 5–8s for 10 images · {reviewCount} row needs manual review
                </p>
              </div>
              <div className="rounded-xl bg-slate-900 px-3 py-2 text-right text-white">
                <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  Verified total
                </p>
                <p className="font-mono text-sm font-bold tabular-nums">{formatRM(ocrTotal)}</p>
              </div>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 px-2.5 py-2">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <div>
                  <p className="text-[10px] font-extrabold text-blue-900">1 Duplicate Blocked</p>
                  <p className="mt-0.5 font-mono text-[9px] font-semibold text-blue-700">
                    Tier-1 pHash · Hamming distance = 2 ≤ 5
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <p className="text-[10px] font-extrabold text-amber-900">1 Overlap Skipped</p>
                  <p className="mt-0.5 font-mono text-[9px] font-semibold text-amber-700">
                    Tier-2 SHA-256 · row hash already seen
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {state.uploads.map((item) => (
                <span
                  key={item.id}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[9px] font-bold',
                    item.status === 'duplicate'
                      ? 'border-blue-200 bg-blue-50 text-blue-700'
                      : item.status === 'queued' || item.status === 'processing'
                        ? 'border-amber-200 bg-amber-50 text-amber-700'
                        : 'border-slate-200 bg-slate-50 text-slate-600',
                  )}
                >
                  <ScanLine className="h-3 w-3" />
                  {item.name}
                  <span className="opacity-60">
                    · {item.status === 'duplicate' ? 'blocked' : item.status}
                  </span>
                </span>
              ))}
            </div>
          </Card>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Toggle
            checked={state.ocrShowBoxes}
            onChange={toggleOcrBoxes}
            label="PaddleOCR bounding boxes"
          />
          <Toggle
            checked={state.ocrShowGrayscale}
            onChange={toggleOcrGrayscale}
            label="OpenCV grayscale preview"
          />
          <Pill tone="slate" className="ml-auto">
            <Layers className="h-3 w-3" /> Side-by-side verification
          </Pill>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-start">
          <Card className="lg:sticky lg:top-4">
            <SectionTitle
              icon={<Smartphone className="h-4 w-4" />}
              title="Source e-wallet screenshot"
              subtitle="IMG_2484.PNG · Touch 'n Go transaction history"
            />

            <div className="mx-auto w-full max-w-[300px] rounded-[2rem] border-[6px] border-slate-900 bg-slate-950 p-3 shadow-xl">
              <div className="mx-auto mb-2 h-1 w-16 rounded-full bg-slate-800" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-emerald-400">
                    Touch &rsquo;n Go eWallet
                  </p>
                  <p className="mt-0.5 text-xs font-extrabold text-white">Transaction history</p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[8px] font-bold text-emerald-300">
                  Today
                </span>
              </div>

              <div
                className={cn(
                  'mt-2.5 space-y-1.5 transition duration-300',
                  state.ocrShowGrayscale && 'grayscale contrast-150',
                )}
              >
                {sourceRows.map((row) => (
                  <div key={row.id} className="relative">
                    <div className="flex items-center justify-between rounded-lg bg-slate-900 px-2.5 py-2">
                      <div className="min-w-0">
                        <p className="truncate text-[9px] font-extrabold text-slate-100">
                          {row.channel}
                        </p>
                        <p className="truncate font-mono text-[7px] font-medium text-slate-500">
                          {row.reference} · {row.time}
                        </p>
                      </div>
                      <p className="shrink-0 font-mono text-[9px] font-bold tabular-nums text-emerald-300">
                        +{formatRM(row.amount)}
                      </p>
                    </div>

                    {state.ocrShowBoxes ? (
                      <div
                        className={cn(
                          'pointer-events-none absolute inset-0 rounded-lg border-2 border-dashed',
                          row.confidence >= 90 ? 'border-emerald-400' : 'border-amber-400',
                        )}
                      >
                        <span
                          className={cn(
                            'absolute -right-1.5 -top-2 rounded px-1 py-0.5 font-mono text-[7px] font-black text-slate-950',
                            row.confidence >= 90 ? 'bg-emerald-400' : 'bg-amber-400',
                          )}
                        >
                          OCR {row.confidence}%
                        </span>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>

              <div className="mt-2.5 flex items-center justify-between rounded-lg border border-slate-800 px-2.5 py-2">
                <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  Merchant
                </span>
                <span className="text-[8px] font-bold text-slate-300">Warung Kak Ani</span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-2.5 py-2">
              <span className="text-[10px] font-semibold text-slate-500">Preprocessing</span>
              <span
                className={cn(
                  'font-mono text-[9px] font-bold',
                  state.ocrShowGrayscale ? 'text-blue-700' : 'text-slate-400',
                )}
              >
                {state.ocrShowGrayscale ? 'grayscale + contrast-150' : 'original capture'}
              </span>
            </div>
          </Card>

          <Card>
            <SectionTitle
              icon={<ScanText className="h-4 w-4" />}
              title="Editable extracted table"
              subtitle={`${acceptedRows.length} rows parsed · green rows commit automatically`}
            />

            <div className="space-y-1">
              {visibleRows.map((row) => (
                <EditableRow key={row.id} row={row} />
              ))}
            </div>

            {acceptedRows.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAllRows((prev) => !prev)}
                className="mt-1.5 w-full rounded-lg border border-dashed border-slate-200 py-1 text-[10px] font-bold text-slate-500 hover:bg-slate-50"
              >
                {showAllRows ? 'Show fewer rows' : `Show all ${acceptedRows.length} extracted rows`}
              </button>
            )}

            {rejectedRows.length > 0 ? (
              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-slate-500" />
                  <p className="text-[10px] font-extrabold text-slate-700">
                    Deduplication guards ({rejectedRows.length})
                  </p>
                </div>
                <ul className="mt-1.5 space-y-1">
                  {rejectedRows.map((row) => (
                    <li key={row.id} className="flex items-start gap-1.5 text-[9px] leading-snug">
                      <X className="mt-0.5 h-3 w-3 shrink-0 text-rose-500" />
                      <span className="text-slate-500">
                        <span className="font-mono font-bold text-slate-700">{row.reference}</span>{' '}
                        {row.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-3">
              <button
                type="button"
                onClick={() => setManualOpen((current) => !current)}
                className={cn(secondaryButtonClass, 'w-full justify-between')}
              >
                <span className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Manual fallback entry
                </span>
                <ChevronDown
                  className={cn('h-4 w-4 transition', manualOpen && 'rotate-180')}
                />
              </button>

              {manualOpen ? (
                <div className="mt-2 space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
                  <div className="grid gap-2 sm:grid-cols-2">
                    <div>
                      <label className={labelClass} htmlFor="manual-channel">
                        Channel
                      </label>
                      <select
                        id="manual-channel"
                        value={manualChannel}
                        onChange={(event) => setManualChannel(event.target.value)}
                        className={cn(inputClass, 'mt-1.5')}
                      >
                        {['DuitNow QR', "Touch 'n Go", 'MAE QR', 'GrabPay', 'Boost', 'Cash'].map(
                          (channel) => (
                            <option key={channel} value={channel}>
                              {channel}
                            </option>
                          ),
                        )}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="manual-amount">
                        Amount (RM)
                      </label>
                      <input
                        id="manual-amount"
                        value={manualAmount}
                        onChange={(event) => setManualAmount(event.target.value)}
                        className={cn(inputClass, 'mt-1.5 font-mono tabular-nums')}
                        placeholder="0.00"
                        inputMode="decimal"
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="manual-ref">
                      Reference (optional)
                    </label>
                    <input
                      id="manual-ref"
                      value={manualRef}
                      onChange={(event) => setManualRef(event.target.value)}
                      className={cn(inputClass, 'mt-1.5 font-mono')}
                      placeholder="DN202611271540"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleManualAdd}
                      className={cn(primaryButtonClass, 'flex-1')}
                    >
                      <Plus className="h-4 w-4" />
                      Add row
                    </button>
                    <button
                      type="button"
                      onClick={() => setManualOpen(false)}
                      className={cn(secondaryButtonClass, 'px-3')}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5">
              {reviewCount > 0 ? (
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-amber-700">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  {reviewCount} row below 90% confidence
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  All rows above the 90% confidence threshold
                </div>
              )}
              <div className="ml-auto text-right">
                <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Batch total
                </p>
                <p className="font-mono text-sm font-bold tabular-nums text-slate-900">
                  {formatRM(ocrTotal)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                commitOcr();
                notify(
                  `Batch committed — ${formatRM(ocrTotal)} recorded as verified digital sales.`,
                );
              }}
              className={cn(
                primaryButtonClass,
                'mt-3 w-full',
                state.ocrCommitted && 'from-emerald-600 to-emerald-600',
              )}
            >
              {state.ocrCommitted ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Committed{state.ocrCommittedAt ? ` at ${state.ocrCommittedAt}` : ''}
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Confirm &amp; Commit Batch
                </>
              )}
            </button>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}