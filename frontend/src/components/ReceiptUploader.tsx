import { useRef, useState } from 'react';
import type { ClipboardEvent, DragEvent } from 'react';
import {
  Camera,
  CheckCircle2,
  FolderOpen,
  HardDrive,
  Image as ImageIcon,
  Loader2,
  Upload,
  X,
} from 'lucide-react';

import type { UploadItem, UploadSource } from '../types';
import { cn, formatFileSize, nowTime } from '../utils/format';
import { Pill } from './ui';

const sourceLabel: Record<UploadSource, string> = {
  camera: 'Camera',
  files: 'Files',
  gallery: 'Gallery',
  drive: 'Drive',
  paste: 'Clipboard',
};

const statusTone = {
  queued: 'amber',
  processing: 'blue',
  ready: 'emerald',
  duplicate: 'rose',
} as const;

const statusLabel = {
  queued: 'Queued',
  processing: 'Processing',
  ready: 'Ready',
  duplicate: 'Duplicate blocked',
} as const;

const channels = ['DuitNow QR', "Touch 'n Go", 'MAE QR', 'GrabPay', 'Cash'];

const sampleFiles: Array<{ name: string; size: number; channel: string }> = [
  { name: 'DuitNow_27Nov_1420.png', size: 486_400, channel: 'DuitNow QR' },
  { name: 'TNG_27Nov_1432.png', size: 512_000, channel: "Touch 'n Go" },
];

export function ReceiptUploader({
  items,
  onAdd,
  onRemove,
  showChannel = false,
  compact = false,
  title,
  hint,
}: {
  items: UploadItem[];
  onAdd: (items: UploadItem[]) => void;
  onRemove: (id: number) => void;
  showChannel?: boolean;
  compact?: boolean;
  title?: string;
  hint?: string;
}) {
  const [channel, setChannel] = useState(channels[0]);
  const [dragging, setDragging] = useState(false);
  const cameraRef = useRef<HTMLInputElement>(null);
  const filesRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);

  const toItems = (files: File[], source: UploadSource): UploadItem[] => {
    const stamp = Date.now();
    return files.map((file, index) => ({
      id: stamp + index,
      name: file.name,
      size: file.size,
      source,
      status: 'queued',
      previewUrl: URL.createObjectURL(file),
      uploadedAt: nowTime(),
      channel: showChannel ? channel : undefined,
    }));
  };

  const handleFiles = (fileList: FileList | null, source: UploadSource) => {
    if (!fileList || fileList.length === 0) return;
    onAdd(toItems(Array.from(fileList), source));
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    handleFiles(event.dataTransfer.files, 'files');
  };

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    const files = Array.from(event.clipboardData.files);
    if (files.length > 0) {
      event.preventDefault();
      handleFiles(event.clipboardData.files, 'paste');
    }
  };

  const addSamples = () => {
    const stamp = Date.now();
    onAdd(
      sampleFiles.map((sample, index) => ({
        id: stamp + index,
        name: sample.name,
        size: sample.size,
        source: 'drive' as const,
        status: 'queued' as const,
        uploadedAt: nowTime(),
        channel: showChannel ? channel : sample.channel,
      })),
    );
  };

  return (
    <div>
      {title ? (
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-[11px] font-extrabold text-slate-800">{title}</p>
          {showChannel ? (
            <select
              value={channel}
              onChange={(event) => setChannel(event.target.value)}
              className="min-h-[34px] rounded-lg border border-slate-200 bg-white px-2 text-[10px] font-bold text-slate-700 outline-none focus:border-emerald-500"
              aria-label="Payment channel"
            >
              {channels.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          ) : null}
        </div>
      ) : null}

      <div
        tabIndex={0}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onPaste={handlePaste}
        className={cn(
          'rounded-2xl border-2 border-dashed p-3 text-center outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15',
          dragging
            ? 'border-emerald-500 bg-emerald-50'
            : 'border-slate-300 bg-slate-50/70 hover:border-emerald-400',
        )}
      >
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <Upload className="h-5 w-5" />
        </div>
        <p className="mt-2 text-[11px] font-extrabold text-slate-800">
          {compact ? 'Drop, paste or capture a screenshot' : 'Drag & drop payment screenshots'}
        </p>
        <p className="mt-0.5 text-[10px] font-medium leading-relaxed text-slate-500">
          {hint ?? "DuitNow QR, Touch 'n Go, MAE, GrabPay · PNG or JPG · multiple files"}
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <button
            type="button"
            onClick={() => cameraRef.current?.click()}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-2 text-[10px] font-extrabold text-white shadow-sm transition hover:bg-emerald-800"
          >
            <Camera className="h-3.5 w-3.5" />
            Take Photo
          </button>
          <button
            type="button"
            onClick={() => filesRef.current?.click()}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 text-[10px] font-extrabold text-slate-700 shadow-sm transition hover:border-slate-300"
          >
            <FolderOpen className="h-3.5 w-3.5" />
            Choose Files
          </button>
          <button
            type="button"
            onClick={() => galleryRef.current?.click()}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 text-[10px] font-extrabold text-slate-700 shadow-sm transition hover:border-slate-300"
          >
            <ImageIcon className="h-3.5 w-3.5" />
            Gallery
          </button>
          <button
            type="button"
            onClick={addSamples}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 text-[10px] font-extrabold text-slate-700 shadow-sm transition hover:border-slate-300"
          >
            <HardDrive className="h-3.5 w-3.5" />
            From Drive
          </button>
        </div>

        <input
          ref={cameraRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(event) => {
            handleFiles(event.target.files, 'camera');
            event.target.value = '';
          }}
        />
        <input
          ref={filesRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(event) => {
            handleFiles(event.target.files, 'files');
            event.target.value = '';
          }}
        />
        <input
          ref={galleryRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(event) => {
            handleFiles(event.target.files, 'gallery');
            event.target.value = '';
          }}
        />
      </div>

      {items.length > 0 ? (
        <ul className="mt-3 space-y-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-2"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100 text-slate-400">
                {item.previewUrl ? (
                  <img src={item.previewUrl} alt={item.name} className="h-full w-full object-cover" />
                ) : (
                  <ImageIcon className="h-4 w-4" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-extrabold text-slate-800">{item.name}</p>
                <p className="mt-0.5 truncate text-[9px] font-semibold text-slate-400">
                  {formatFileSize(item.size)} · {sourceLabel[item.source]} · {item.uploadedAt}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1">
                  <Pill tone={statusTone[item.status]} className="px-1.5 py-0.5 text-[8px]">
                    {item.status === 'processing' ? (
                      <Loader2 className="h-2.5 w-2.5 animate-spin" />
                    ) : item.status === 'ready' ? (
                      <CheckCircle2 className="h-2.5 w-2.5" />
                    ) : null}
                    {statusLabel[item.status]}
                  </Pill>
                  {item.channel ? (
                    <Pill tone="slate" className="px-1.5 py-0.5 text-[8px]">
                      {item.channel}
                    </Pill>
                  ) : null}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="rounded-lg p-1.5 text-slate-300 transition hover:bg-rose-50 hover:text-rose-600"
                aria-label={`Remove ${item.name}`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-center text-[10px] font-semibold text-slate-400">
          No files attached yet.
        </p>
      )}
    </div>
  );
}
