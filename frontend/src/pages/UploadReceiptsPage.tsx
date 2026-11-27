import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ScanLine,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { ReceiptUploader } from '../components/ReceiptUploader';
import {
  Card,
  Pill,
  SectionTitle,
  StatCard,
  primaryButtonClass,
} from '../components/ui';
import { useUntungKu } from '../context/UntungKuContext';
import { DEMO_DATE } from '../data/untungkuMockData';

const stages = [
  'Tier-1 pHash duplicate check',
  'OpenCV grayscale preprocess',
  'PaddleOCR text + confidence',
  'Regex / SHA-256 row dedup',
];

export function UploadReceiptsPage() {
  const { state, queuedUploads, addUploads, removeUpload, processUploads, notify } =
    useUntungKu();
  const navigate = useNavigate();

  const ready = state.uploads.filter((item) => item.status === 'ready').length;
  const duplicates = state.uploads.filter((item) => item.status === 'duplicate').length;

  const handleProcess = () => {
    if (queuedUploads === 0) {
      notify('Add at least one screenshot before running OCR.', 'warning');
      return;
    }
    processUploads();
    notify(`${queuedUploads} screenshot${queuedUploads === 1 ? '' : 's'} processed — review the extracted rows.`);
    navigate('/preview/3');
  };

  return (
    <AppShell activeScreen={3} showBottomNav>
      <div className="mx-auto w-full max-w-6xl px-4 py-4 lg:px-8 lg:py-6">
        <PageHeader
          title="Upload Receipts"
          subtitle={`${DEMO_DATE} · camera-first capture for DuitNow, Touch 'n Go, MAE and GrabPay`}
          actions={
            <Pill tone={queuedUploads > 0 ? 'amber' : 'slate'} dot>
              {queuedUploads} queued
            </Pill>
          }
        />

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <StatCard
            label="Files in batch"
            value={String(state.uploads.length)}
            sub="This session"
            icon={<Upload className="h-4 w-4" />}
          />
          <StatCard
            label="Queued for OCR"
            value={String(queuedUploads)}
            sub="Awaiting processing"
            icon={<ScanLine className="h-4 w-4" />}
          />
          <StatCard
            label="Processed"
            value={String(ready)}
            sub="Rows extracted"
            icon={<CheckCircle2 className="h-4 w-4" />}
          />
          <StatCard
            label="Duplicates blocked"
            value={String(duplicates)}
            sub="Tier-1 pHash"
            icon={<ShieldCheck className="h-4 w-4" />}
          />
        </div>

        <div className="mt-3 grid gap-4 lg:grid-cols-[1.15fr_.85fr] lg:items-start">
          <Card>
            <SectionTitle
              icon={<Camera className="h-4 w-4" />}
              title="Add payment screenshots"
              subtitle="Take a photo, pick from files or gallery, drag, or paste from the clipboard."
            />
            <ReceiptUploader
              items={state.uploads}
              onAdd={(items) => {
                addUploads(items);
                notify(
                  `${items.length} file${items.length === 1 ? '' : 's'} added to the OCR batch.`,
                  'info',
                );
              }}
              onRemove={removeUpload}
            />
          </Card>

          <div className="space-y-4">
            <Card>
              <SectionTitle
                icon={<ScanLine className="h-4 w-4" />}
                title="Batch summary"
                subtitle="Confirm the queue, then run the OCR pipeline."
              />
              <dl className="space-y-2 text-[11px]">
                {[
                  { label: 'Screenshots', value: String(state.uploads.length) },
                  { label: 'Queued', value: String(queuedUploads) },
                  { label: 'Ready', value: String(ready) },
                  { label: 'Duplicate blocked', value: String(duplicates) },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between">
                    <dt className="font-semibold text-slate-500">{row.label}</dt>
                    <dd className="font-mono font-bold tabular-nums text-slate-900">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={handleProcess}
                disabled={queuedUploads === 0}
                className={`${primaryButtonClass} mt-3 w-full`}
              >
                <ScanLine className="h-4 w-4" />
                Process with OCR
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/preview/3')}
                className="mt-2 w-full text-center text-[10px] font-bold text-emerald-700 underline-offset-2 hover:underline"
              >
                Go to verification table
              </button>
            </Card>

            <Card>
              <SectionTitle
                icon={<ShieldCheck className="h-4 w-4" />}
                title="What happens next"
                subtitle="Each screenshot passes four deterministic stages."
              />
              <ol className="space-y-2">
                {stages.map((stage, index) => (
                  <li key={stage} className="flex items-start gap-2 text-[10px] font-semibold text-slate-600">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-emerald-50 text-[9px] font-black text-emerald-700">
                      {index + 1}
                    </span>
                    {stage}
                  </li>
                ))}
              </ol>
              <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-[9px] font-medium leading-relaxed text-slate-500">
                Files stay on your phone while offline. Previews reset on reload, but filenames and
                counts are kept until you reset the demo.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
