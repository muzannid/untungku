import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Upload,
} from 'lucide-react';

import { AppShell } from '../components/AppShell';
import {
  Card,
  Pill,
  inputClass,
  labelClass,
  primaryButtonClass,
} from '../components/ui';
import { useUntungKu } from '../context/UntungKuContext';
import { DEMO_DATE } from '../data/untungkuMockData';
import type { Profile } from '../types';
import { cn } from '../utils/format';

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-4 w-4" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59A14.5 14.5 0 0 1 9.5 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.94 23.94 0 0 0 0 24c0 3.87.92 7.52 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.9-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.17 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

export function AuthProfilePage() {
  const { state, signIn, saveProfile, notify } = useUntungKu();
  const [tab, setTab] = useState<'signin' | 'profile'>('signin');
  const [email, setEmail] = useState(state.profile.email);
  const [password, setPassword] = useState('untungku123');
  const [showPassword, setShowPassword] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [profileForm, setProfileForm] = useState<Profile>(state.profile);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSignIn = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      notify('Please fix the highlighted fields.', 'danger');
      return;
    }
    signIn(email.trim());
    notify('Signed in — HS256 JWT issued for this demo session.');
  };

  const handleGoogle = () => {
    setGoogleLoading(true);
    window.setTimeout(() => {
      signIn(state.profile.email);
      setGoogleLoading(false);
      notify('Google OAuth 2.0 demo sign-in completed.', 'info');
    }, 900);
  };

  const handleLogo = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setLogoUrl(URL.createObjectURL(file));
    notify(`Logo "${file.name}" attached — it will appear on A4 statements.`);
  };

  const handleSaveProfile = (event: FormEvent) => {
    event.preventDefault();
    if (!profileForm.businessName.trim() || !profileForm.phone.trim() || !profileForm.location.trim()) {
      notify('Business name, phone and location are required.', 'danger');
      return;
    }
    setSaving(true);
    window.setTimeout(() => {
      saveProfile({ ...profileForm, initials: profileForm.initials || 'AN' });
      setSaving(false);
      notify('Business profile saved. PDF headers will use these details.');
    }, 500);
  };

  const field = (key: keyof Profile) => ({
    value: profileForm[key],
    onChange: (event: ChangeEvent<HTMLInputElement>) =>
      setProfileForm((current) => ({ ...current, [key]: event.target.value })),
  });

  return (
    <AppShell activeScreen={1} minimalNav={!state.signedIn}>
      <div className="mx-auto w-full max-w-6xl px-4 py-5 lg:grid lg:grid-cols-[1.02fr_.98fr] lg:items-start lg:gap-8 lg:px-8 lg:py-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-600 px-5 pb-6 pt-5 text-white shadow-xl lg:sticky lg:top-24 lg:px-7 lg:pb-8 lg:pt-7">
          <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-emerald-300/25 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-12 -left-6 h-32 w-32 rounded-full bg-teal-200/10 blur-2xl" />

          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 text-sm font-black ring-1 ring-white/30">
                U
              </span>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-emerald-200">
                  UntungKu
                </p>
                <p className="text-sm font-extrabold leading-tight">Buku harian, tanpa buku.</p>
              </div>
            </div>
            <Pill tone="white" dot>
              {DEMO_DATE.split(',')[0]}
            </Pill>
          </div>

          <h1 className="relative mt-6 text-[26px] font-extrabold leading-[1.15] tracking-tight lg:mt-8 lg:text-3xl">
            Your stall&rsquo;s cash flow,
            <br />
            <span className="text-emerald-300">bank-ready.</span>
          </h1>
          <p className="relative mt-2 max-w-[320px] text-[11px] font-medium leading-relaxed text-emerald-100/85 lg:text-xs">
            Track the opening float, scan DuitNow receipts with PaddleOCR, and lock the day with a
            PDF statement lenders trust.
          </p>

          <div className="relative mt-5 grid grid-cols-3 gap-2 text-center">
            {[
              { label: 'Screenshots', value: '4.2s' },
              { label: 'Auto-accept', value: '92.4%' },
              { label: 'Offline queue', value: 'IndexedDB' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/15 bg-white/10 px-2 py-2 backdrop-blur"
              >
                <p className="font-mono text-[11px] font-bold tabular-nums">{item.value}</p>
                <p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-emerald-200/80">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="relative mt-5 hidden items-start gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 lg:flex">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
            <p className="text-[10px] font-medium leading-relaxed text-emerald-100/85">
              Vendor data stays on your phone until it syncs. Admins only ever see aggregated
              telemetry — never your ledger.
            </p>
          </div>
        </div>

        <div className="mt-4 lg:mt-0">
          <Card className="p-3 lg:p-4">
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
              {(
                [
                  { id: 'signin', label: 'Sign In' },
                  { id: 'profile', label: 'Business Profile' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    'min-h-[42px] rounded-lg text-xs font-extrabold transition',
                    tab === item.id
                      ? 'bg-white text-emerald-800 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700',
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {tab === 'signin' ? (
              <form onSubmit={handleSignIn} noValidate className="mt-4 space-y-3">
                {state.signedIn ? (
                  <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-[11px] font-semibold text-emerald-900">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      Signed in as <span className="font-extrabold">{state.profile.email}</span>.
                      Continue to the shift dashboard whenever you are ready.
                    </span>
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={handleGoogle}
                  disabled={googleLoading}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:opacity-60"
                >
                  {googleLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
                  ) : (
                    <GoogleMark />
                  )}
                  {googleLoading ? 'Connecting to Google…' : 'Continue with Google (OAuth 2.0)'}
                </button>

                <div className="flex items-center gap-2 py-0.5">
                  <span className="h-px flex-1 bg-slate-200" />
                  <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    or use email
                  </span>
                  <span className="h-px flex-1 bg-slate-200" />
                </div>

                <div>
                  <label className={labelClass} htmlFor="signin-email">
                    Email
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="signin-email"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className={cn(inputClass, 'pl-10', errors.email && 'border-rose-300')}
                      placeholder="ani.hassan@gmail.com"
                      autoComplete="email"
                    />
                  </div>
                  {errors.email ? (
                    <p className="mt-1 text-[10px] font-semibold text-rose-600">{errors.email}</p>
                  ) : null}
                </div>

                <div>
                  <label className={labelClass} htmlFor="signin-password">
                    Password
                  </label>
                  <div className="relative mt-1.5">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="signin-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className={cn(inputClass, 'pl-10 pr-11', errors.password && 'border-rose-300')}
                      placeholder="••••••••"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((current) => !current)}
                      className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password ? (
                    <p className="mt-1 text-[10px] font-semibold text-rose-600">{errors.password}</p>
                  ) : null}
                </div>

                <button type="submit" className={cn(primaryButtonClass, 'w-full')}>
                  Sign in securely
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleSaveProfile} noValidate className="mt-4 space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-700 to-teal-500 text-lg font-black text-white shadow-sm">
                    {logoUrl ? (
                      <img src={logoUrl} alt="Stall logo preview" className="h-full w-full object-cover" />
                    ) : (
                      state.profile.initials
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900">Stall branding</p>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-slate-500">
                      Appears on the A4 bank-ready PDF header and printed statements.
                    </p>
                    <label className="mt-2 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-[10px] font-bold text-slate-700 shadow-sm transition hover:border-slate-300">
                      <Upload className="h-3.5 w-3.5" />
                      Upload logo
                      <input type="file" accept="image/*" className="hidden" onChange={handleLogo} />
                    </label>
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="business-name">
                    Business name
                  </label>
                  <div className="relative mt-1.5">
                    <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input id="business-name" className={cn(inputClass, 'pl-10')} {...field('businessName')} />
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="ssm-number">
                    SSM registration ID{' '}
                    <span className="font-medium normal-case tracking-normal text-slate-400">
                      (optional)
                    </span>
                  </label>
                  <div className="relative mt-1.5">
                    <BadgeCheck className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input id="ssm-number" className={cn(inputClass, 'pl-10')} {...field('ssmNumber')} />
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="contact-phone">
                    Contact phone
                  </label>
                  <div className="relative mt-1.5">
                    <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input id="contact-phone" className={cn(inputClass, 'pl-10')} {...field('phone')} />
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="location">
                    Operating location
                  </label>
                  <div className="relative mt-1.5">
                    <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input id="location" className={cn(inputClass, 'pl-10')} {...field('location')} />
                  </div>
                </div>

                <button type="submit" disabled={saving} className={cn(primaryButtonClass, 'w-full')}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                  {saving ? 'Saving profile…' : 'Save business profile'}
                </button>
              </form>
            )}
          </Card>

          <div className="mt-3 flex items-center justify-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            TLS 1.3 · bcrypt · HS256 signed JWT
          </div>
        </div>
      </div>
    </AppShell>
  );
}
