import { useEffect, useState } from 'react';
import { Icon } from './components/Icon';
import { Sidebar } from './components/Sidebar';
import { TaskModal } from './components/TaskModal';
import { AriaAssistantPage } from './pages/AriaAssistantPage';
import { CalendarPage } from './pages/CalendarPage';
import { DailyPlannerPage } from './pages/DailyPlannerPage';
import { DashboardPage } from './pages/DashboardPage';
import { EisenhowerMatrixPage } from './pages/EisenhowerMatrixPage';
import { HabitsPage } from './pages/HabitsPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { MusicPage } from './pages/MusicPage';
import { FocusPage } from './pages/FocusPage';
import { SupportPage } from './pages/SupportPage';
import { AdminPage } from './pages/AdminPage';
import { CalculatorPage, applyWallpaper } from './pages/CalculatorPage';
import { AppProvider, useApp } from './store/AppContext';


interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
}



function downloadSetupFile() {
  const blob = new Blob([atob('QGVjaG8gb2ZmDQp0aXRsZSBOZXphbVlhciBTZXR1cA0KZWNobyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PQ0KZWNobyAgIE5lemFtWWFyIC0gU21hcnQgUGxhbm5lciAtIFNldHVwDQplY2hvICAgQ3JlYXRvcjogQXNoYSBLZWlnaG9iYWRpLCBBc3Npc3RhbnQ6IE11c2UNCmVjaG8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0NCmVjaG8uDQplY2hvIEluc3RhbGxpbmcgTmV6YW1ZYXIgb24geW91ciBjb21wdXRlci4uLg0KcG93ZXJzaGVsbCAtTm9Qcm9maWxlIC1FeGVjdXRpb25Qb2xpY3kgQnlwYXNzIC1Db21tYW5kICIkdXJsPSdodHRwczovL2FzaGFrZWlnaG9iYWRpLW9zcy5naXRodWIuaW8vTmV6YW1ZYXIvJzsgJGNocm9tZT1AKCIkZW52OlByb2dyYW1GaWxlc1xHb29nbGVcQ2hyb21lXEFwcGxpY2F0aW9uXGNocm9tZS5leGUiLCIke2VudjpQcm9ncmFtRmlsZXMoeDg2KX1cR29vZ2xlXENocm9tZVxBcHBsaWNhdGlvblxjaHJvbWUuZXhlIiwiJGVudjpMb2NhbEFwcERhdGFcR29vZ2xlXENocm9tZVxBcHBsaWNhdGlvblxjaHJvbWUuZXhlIikgfCBXaGVyZS1PYmplY3QgeyBUZXN0LVBhdGggJF8gfSB8IFNlbGVjdC1PYmplY3QgLUZpcnN0IDE7ICRlZGdlPUAoIiRlbnY6UHJvZ3JhbUZpbGVzXE1pY3Jvc29mdFxFZGdlXEFwcGxpY2F0aW9uXG1zZWRnZS5leGUiLCIke2VudjpQcm9ncmFtRmlsZXMoeDg2KX1cTWljcm9zb2Z0XEVkZ2VcQXBwbGljYXRpb25cbXNlZGdlLmV4ZSIpIHwgV2hlcmUtT2JqZWN0IHsgVGVzdC1QYXRoICRfIH0gfCBTZWxlY3QtT2JqZWN0IC1GaXJzdCAxOyAkYnJvd3Nlcj1pZigkY2hyb21lKXskY2hyb21lfWVsc2V7JGVkZ2V9OyAkd3M9TmV3LU9iamVjdCAtQ29tT2JqZWN0IFdTY3JpcHQuU2hlbGw7IGZvcmVhY2goJGRpciBpbiBAKFtFbnZpcm9ubWVudF06OkdldEZvbGRlclBhdGgoJ0Rlc2t0b3AnKSxbRW52aXJvbm1lbnRdOjpHZXRGb2xkZXJQYXRoKCdQcm9ncmFtcycpKSl7ICRsbms9JHdzLkNyZWF0ZVNob3J0Y3V0KChKb2luLVBhdGggJGRpciAnTmV6YW1ZYXIubG5rJykpOyBpZigkYnJvd3Nlcil7ICRsbmsuVGFyZ2V0UGF0aD0kYnJvd3NlcjsgJGxuay5Bcmd1bWVudHM9Jy0tYXBwPScrJHVybCB9IGVsc2UgeyAkbG5rLlRhcmdldFBhdGg9JHVybCB9OyAkbG5rLkRlc2NyaXB0aW9uPSdOZXphbVlhciAtIFNtYXJ0IFBsYW5uZXInOyAkbG5rLlNhdmUoKSB9OyBXcml0ZS1Ib3N0ICdTaG9ydGN1dCBjcmVhdGVkIG9uIERlc2t0b3AgYW5kIFN0YXJ0IE1lbnUuJyINCmVjaG8uDQplY2hvIEluc3RhbGxhdGlvbiBmaW5pc2hlZCBzdWNjZXNzZnVsbHkhDQplY2hvIE5lemFtWWFyIGljb24gaXMgbm93IG9uIHlvdXIgRGVza3RvcCBhbmQgU3RhcnQgTWVudS4NCmVjaG8gUHJlc3MgYW55IGtleSB0byBvcGVuIE5lemFtWWFyLi4uDQpwYXVzZSA+bnVsDQpzdGFydCAiIiAiJVVTRVJQUk9GSUxFJVxEZXNrdG9wXE5lemFtWWFyLmxuayINCg==')], { type: 'application/octet-stream' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'NezamYar-Setup.bat';
  a.click();
  URL.revokeObjectURL(a.href);
}

function InstallButton() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [dismissed, setDismissed] = useState(() => {
    try { return Number(localStorage.getItem('nezamyar_install_dismissed') ?? 0) > Date.now(); } catch { return false; }
  });
  const [installed] = useState(
    () =>
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as { standalone?: boolean }).standalone === true,
  );
  const ua = window.navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua);
  const isMobile = isIOS || /Android/.test(ua) || window.innerWidth < 768;

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (installed || dismissed) return null;

  return (
    <div className="fixed right-5 bottom-24 lg:bottom-5 z-50 flex flex-col items-end gap-2">
      {showHelp && (
        <div className="max-w-xs p-4 rounded-2xl bg-white dark:bg-[#1e1e2e] text-light-on-surface dark:text-dark-on-surface shadow-xl text-sm leading-7">
          <p className="font-bold mb-1">نصب نظم‌یار روی {isMobile ? 'گوشی' : 'کامپیوتر'}</p>
          {isIOS ? (
            <>
              <p>در سافاری: دکمه‌ی اشتراک‌گذاری (مربع با فلش رو به بالا) رو بزن.</p>
              <p>بعد «افزودن به صفحه اصلی» (Add to Home Screen) رو انتخاب کن و «افزودن» رو بزن.</p>
              <p>آیکون نظم‌یار روی صفحه‌ی اصلی گوشی می‌آید و مثل برنامه باز می‌شود.</p>
            </>
          ) : isMobile ? (
            <>
              <p>در کروم گوشی: منوی ⋮ بالا سمت راست رو بزن.</p>
              <p>بعد «نصب برنامه» یا «افزودن به صفحه اصلی» رو انتخاب کن.</p>
              <p>آیکون نظم‌یار روی صفحه‌ی اصلی گوشی می‌آید و مثل برنامه باز می‌شود، حتی بدون اینترنت.</p>
            </>
          ) : (
            <>
              <p>در کروم: منوی ⋮ بالا سمت راست ← «ذخیره و اشتراک‌گذاری» ← «نصب صفحه به‌عنوان برنامه».</p>
              <p>در اج: منوی ⋯ ← «برنامه‌ها» ← «نصب این سایت به‌عنوان برنامه».</p>
              <p>بعد از نصب، آیکون نظم‌یار روی دسکتاپ می‌آید و مستقیم بازش می‌کنی.</p>
            </>
          )}
        </div>
      )}
      <button
        type="button"
        aria-label="بستن پیشنهاد نصب"
        onClick={() => {
          try { localStorage.setItem('nezamyar_install_dismissed', String(Date.now() + 7 * 24 * 60 * 60 * 1000)); } catch { /* ignore */ }
          setDismissed(true);
        }}
        className="w-7 h-7 rounded-full bg-white/90 text-[#583cb4] shadow flex items-center justify-center text-sm"
      >
        ✕
      </button>
      <button
        type="button"
        onClick={async () => {
          if (deferred) {
            await deferred.prompt();
            await deferred.userChoice;
            setDeferred(null);
          } else {
            setShowHelp((v) => !v);
          }
        }}
        className="px-4 py-3 rounded-full bg-[#583cb4] text-white font-label text-label-md flex items-center gap-2 shadow-lg hover:bg-[#4a3199] transition-colors"
      >
        <Icon name="download" className="text-[20px]" />
        <span>{isMobile ? 'نصب برنامه روی گوشی' : 'نصب برنامه روی کامپیوتر'}</span>
      </button>
      {!isMobile && (
      <button
        type="button"
        onClick={downloadSetupFile}
        className="px-4 py-3 rounded-full bg-white text-[#583cb4] border-2 border-[#583cb4] font-label text-label-md flex items-center gap-2 shadow-lg hover:bg-[#efeaff] transition-colors"
      >
        <Icon name="file_download" className="text-[20px]" />
        <span>دانلود فایل نصب</span>
      </button>
      )}
    </div>
  );
}


function OnboardingModal() {
  const { profile, saveProfile } = useApp();
  const [name, setName] = useState('');
  const [interests, setInterests] = useState('');
  const [dislikes, setDislikes] = useState('');
  const [assistantName, setAssistantName] = useState('آریا');

  if (profile.onboarded) return null;

  const inputCls =
    'w-full px-4 py-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface outline-none focus:border-[#583cb4]';
  const labelCls = 'block mb-1.5 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface';

  return (
    <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-lg my-auto p-6 rounded-3xl bg-white dark:bg-[#1e1e2e] shadow-2xl">
        <div className="text-center mb-5">
          <div className="text-4xl mb-2">👋</div>
          <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">به نظم‌یار خوش آمدی!</h2>
          <p className="text-sm mt-1 text-light-on-surface-variant dark:text-dark-on-surface-variant">
            قبل از شروع، چند سؤال کوتاه تا برنامه رو برای خودت شخصی‌سازی کنیم.
          </p>
        </div>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            saveProfile({
              ...profile,
              name: name.trim() || profile.name,
              interests: interests.trim(),
              dislikes: dislikes.trim(),
              assistantName: assistantName.trim() || 'آریا',
              onboarded: true,
            });
          }}
        >
          <div>
            <label className={labelCls} htmlFor="ob-name">اسم و فامیلت چیه؟</label>
            <input id="ob-name" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="مثلاً اشا کیقبادی" autoFocus />
          </div>
          <div>
            <label className={labelCls} htmlFor="ob-interests">به چه چیزهایی علاقه داری؟</label>
            <input id="ob-interests" className={inputCls} value={interests} onChange={(e) => setInterests(e.target.value)} placeholder="مثلاً ورزش، کتاب، برنامه‌نویسی، موسیقی" />
          </div>
          <div>
            <label className={labelCls} htmlFor="ob-dislikes">چه کاری رو دوست نداری؟</label>
            <input id="ob-dislikes" className={inputCls} value={dislikes} onChange={(e) => setDislikes(e.target.value)} placeholder="مثلاً کارهای اداری، صبح زود بیدار شدن" />
          </div>
          <div>
            <label className={labelCls} htmlFor="ob-assistant">اسم دستیارت توی سایت چی باشه؟</label>
            <input id="ob-assistant" className={inputCls} value={assistantName} onChange={(e) => setAssistantName(e.target.value)} placeholder="آریا" />
          </div>
          <button type="submit" className="w-full py-3.5 rounded-full bg-[#583cb4] text-white font-label text-label-lg shadow-lg hover:bg-[#4a3199] transition-colors">
            شروع کنیم 🚀
          </button>
          <button
            type="button"
            onClick={() => saveProfile({ ...profile, onboarded: true })}
            className="w-full py-2 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:underline"
          >
            بعداً جواب می‌دم
          </button>
        </form>
      </div>
    </div>
  );
}


function UpdateNewsModal() {
  const [open, setOpen] = useState(() => {
    try { if (localStorage.getItem('nezamyar_intro_seen_v1') !== '1') { localStorage.setItem('nezamyar_update_seen_v8', '1'); return false; } return localStorage.getItem('nezamyar_update_seen_v8') !== '1'; } catch { return false; }
  });
  if (!open) return null;
  const close = () => {
    try { localStorage.setItem('nezamyar_update_seen_v8', '1'); } catch { /* ignore */ }
    setOpen(false);
  };
  const news = [
    'ظاهر سه‌بعدی کامل سایت با کارت‌های شناور',
    'کد جایزه و حالت طلایی برای دارندگان کد',
    'منوی پایین گوشی و نشان تعداد کارها روی منوها',
    'قابل نصب روی گوشی و کامپیوتر، حتی آفلاین',
    'پشتیبان‌گیری و بازیابی اطلاعات با یک فایل',
  ];
  const fixes = [
    'تاریخ سایت واقعی شد؛ دیگر ثابت نیست',
    'تقویم واقعی با ماه قبل و بعد',
    'عادت‌ها هر روز و هر هفته خودکار ریست می‌شوند',
    'نمودار گزارش واقعی شد، عدد ساختگی ندارد',
    'چت دستیار با رفتن به صفحه دیگر پاک نمی‌شود',
  ];
  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-3 bg-black/50 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="تازه‌های نظم‌یار">
      <div className="w-full max-w-md max-h-[88dvh] overflow-y-auto rounded-2xl bg-white dark:bg-dark-surface-container p-5 shadow-2xl page-enter">
        <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">🚀 آپدیت بزرگ نظم‌یار رسید!</h2>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">سازنده: اشا کیقبادی، دستیارش میوز</p>
        <h3 className="font-title text-title-md text-emerald-600 dark:text-emerald-400 mt-4">✨ چیزهای جدید</h3>
        <ul className="mt-1.5 flex flex-col gap-1">
          {news.map((n) => <li key={n} className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">• {n}</li>)}
        </ul>
        <h3 className="font-title text-title-md text-rose-500 dark:text-rose-400 mt-4">🐛 باگ‌هایی که رفع شد</h3>
        <ul className="mt-1.5 flex flex-col gap-1">
          {fixes.map((n) => <li key={n} className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">• {n}</li>)}
        </ul>
        <button type="button" onClick={close} className="mt-5 w-full py-3 rounded-xl bg-gradient-to-l from-violet-600 to-indigo-600 text-white font-label text-label-lg shadow hover:opacity-90 active:scale-[0.98] transition-all">
          فهمیدم، بزن بریم 🎉
        </button>
      </div>
    </div>
  );
}


function HabitsLock() {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const [, setTick] = useState(0);
  const unlocked = (() => { try { return localStorage.getItem('nezamyar_vip') === '1'; } catch { return false; } })();
  if (unlocked) return <HabitsPage />;
  const tryUnlock = () => {
    const normalized = code.trim().toLowerCase().replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\s+/g, '');
    if (normalized === 'asha123' || normalized === 'اشا123') {
      try { localStorage.setItem('nezamyar_vip', '1'); } catch { /* ignore */ }
      document.body.classList.add('vip-gold');
      setTick((v) => v + 1);
    } else {
      setError(true);
    }
  };
  return (
    <main className="flex-1 flex items-center justify-center p-gutter-lg">
      <section className="w-full max-w-md rounded-2xl bg-white dark:bg-dark-surface-container p-6 shadow-xl text-center page-enter">
        <div className="text-6xl mb-3">🔒</div>
        <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">بخش عادت‌ها قفل است</h2>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
          کد دعوت رو داری؟ 🎁 کد رو وارد کن تا بخش عادت‌ها و حالت طلایی برات فعال بشه.
        </p>
        <input
          type="text"
          value={code}
          onChange={(e) => { setCode(e.target.value); setError(false); }}
          onKeyDown={(e) => { if (e.key === 'Enter') tryUnlock(); }}
          placeholder="کد دعوت رو وارد کن"
          dir="ltr"
          className="mt-4 w-full px-3.5 py-3 rounded-md bg-light-surface-container dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-amber-300 dark:border-amber-700 font-body text-body-md text-center tracking-widest focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        />
        {error && <p className="font-body text-body-sm text-light-error dark:text-dark-error mt-2">این کد درست نیست؛ دوباره چک کن.</p>}
        <button type="button" onClick={tryUnlock} className="mt-4 w-full py-3 rounded-xl bg-gradient-to-l from-amber-400 to-yellow-500 text-amber-950 font-label text-label-lg shadow hover:opacity-90 active:scale-[0.98] transition-all">
          بازش کن 🎉
        </button>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-3">
          کد نداری؟ از اشا بگیرش!
        </p>
      </section>
    </main>
  );
}


function WelcomeIntro() {
  const [open, setOpen] = useState(() => {
    try { return localStorage.getItem('nezamyar_intro_seen_v1') !== '1'; } catch { return false; }
  });
  if (!open) return null;
  const start = () => {
    try { localStorage.setItem('nezamyar_intro_seen_v1', '1'); } catch { /* ignore */ }
    setOpen(false);
  };
  const features = [
    '📋 ماتریس آیزنهاور: کارهات رو بر اساس مهم و فوری بودن بچین',
    '🗓️ تقویم شمسی واقعی و برنامه روزانه',
    '✅ پیگیری عادت‌ها (با کد دعوت باز می‌شه)',
    '📊 گزارش پیشرفت و نمودار واقعی',
    '🤖 دستیار هوشمند با اسم دلخواه خودت',
    '📱 قابل نصب روی گوشی و کامپیوتر، حتی آفلاین',
  ];
  const updates = [
    'ظاهر سه‌بعدی کامل سایت و منوها',
    'کد جایزه و حالت طلایی برای دارندگان کد',
    'قفل بخش عادت‌ها با کد دعوت',
    'منوی پایین گوشی و نشان تعداد کارها',
    'پشتیبان‌گیری و بازیابی اطلاعات',
    'رفع باگ تاریخ ثابت، تقویم، ریست عادت‌ها و نمودار ساختگی',
    'آپدیت خودکار سایت، بدون نیاز به رفرش دستی',
  ];
  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-gradient-to-b from-indigo-950 via-violet-800 to-teal-700 text-white" role="dialog" aria-modal="true" aria-label="خوش آمدی به نظم‌یار">
      <div className="min-h-full flex flex-col items-center justify-center px-5 py-10 max-w-lg mx-auto text-center page-enter">
        <div className="w-20 h-20 rounded-3xl bg-white shadow-2xl flex items-center justify-center text-5xl mb-4">✓</div>
        <h1 className="font-headline text-5xl font-black drop-shadow">نظم‌یار</h1>
        <p className="font-title text-title-lg text-amber-300 mt-2">تا هیچ‌وقت عقب نمونی 🚀</p>
        <p className="font-body text-body-md text-indigo-100 mt-3">
          برنامه‌ریز هوشمند فارسی؛ کارهات، عادت‌هات و برنامه روزانه‌ت رو یه جا مرتب کن.
        </p>
        <p className="font-label text-label-lg mt-4 px-4 py-2 rounded-full bg-white/15 backdrop-blur">
          سازنده: اشا کیقبادی 👑 دستیارش: میوز
        </p>
        <section className="w-full mt-6 rounded-2xl bg-white/10 backdrop-blur p-4 text-right shadow-xl">
          <h2 className="font-title text-title-md text-emerald-300">این سایت چه کارهایی می‌کنه؟</h2>
          <ul className="mt-2 flex flex-col gap-1.5">
            {features.map((f) => <li key={f} className="font-body text-body-md">{f}</li>)}
          </ul>
        </section>
        <section className="w-full mt-4 rounded-2xl bg-white/10 backdrop-blur p-4 text-right shadow-xl">
          <h2 className="font-title text-title-md text-amber-300">✨ همه آپدیت‌های سایت</h2>
          <ul className="mt-2 flex flex-col gap-1.5">
            {updates.map((u) => <li key={u} className="font-body text-body-md">• {u}</li>)}
          </ul>
        </section>
        <button type="button" onClick={start} className="mt-7 w-full py-4 rounded-2xl bg-gradient-to-l from-amber-400 to-yellow-500 text-amber-950 font-headline text-title-lg shadow-2xl hover:opacity-90 active:scale-[0.98] transition-all">
          شروع کن 🎉
        </button>
        <p className="font-body text-body-sm text-indigo-200 mt-3">نسخه جدید • اطلاعاتت فقط روی دستگاه خودت ذخیره می‌شه</p>
      </div>
    </div>
  );
}

function VisitorCount() {
  const [count, setCount] = useState<number | null>(null);
  const [online, setOnline] = useState<number | null>(null);
  useEffect(() => {
    const today = new Date().toDateString();
    let counted = false;
    try { counted = localStorage.getItem('nezamyar_counted_day') === today; } catch { counted = true; }
    const url = counted
      ? 'https://abacus.jasoncameron.dev/get/nezamyar-asha/visits'
      : 'https://abacus.jasoncameron.dev/hit/nezamyar-asha/visits';
    fetch(url)
      .then((r) => r.json())
      .then((d) => {
        if (typeof d?.value === 'number') {
          setCount(d.value);
          try { localStorage.setItem('nezamyar_counted_day', today); } catch { /* ignore */ }
        }
      })
      .catch(() => {});
  }, []);
  useEffect(() => {
    const bucket = (offsetMin: number) => {
      const d = new Date(Date.now() - offsetMin * 60000);
      return `online-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}`;
    };
    const beat = async () => {
      try {
        const cur = bucket(0);
        let last = '';
        try { last = sessionStorage.getItem('nezamyar_online_bucket') ?? ''; } catch { /* ignore */ }
        if (last !== cur) {
          await fetch(`https://abacus.jasoncameron.dev/hit/nezamyar-asha/${cur}`).catch(() => {});
          try { sessionStorage.setItem('nezamyar_online_bucket', cur); } catch { /* ignore */ }
        }
        const [a, b] = await Promise.all([
          fetch(`https://abacus.jasoncameron.dev/get/nezamyar-asha/${bucket(0)}`).then((r) => r.json()).catch(() => null),
          fetch(`https://abacus.jasoncameron.dev/get/nezamyar-asha/${bucket(1)}`).then((r) => r.json()).catch(() => null),
        ]);
        const vals = [a?.value, b?.value].filter((v) => typeof v === 'number') as number[];
        setOnline(Math.max(1, ...vals));
      } catch { /* ignore */ }
    };
    beat();
    const t = setInterval(beat, 20000);
    return () => clearInterval(t);
  }, []);
  if (count === null && online === null) return null;
  const offline = count !== null && online !== null ? Math.max(0, count - online) : null;
  return (
    <div className="fixed bottom-24 lg:bottom-5 left-4 z-40 rounded-2xl bg-black/55 text-white text-xs px-3 py-2 backdrop-blur shadow leading-5" dir="rtl">
      {count !== null && <div>👥 تا حالا {count.toLocaleString('fa-IR')} نفر از نظم‌یار استفاده کردن</div>}
      {online !== null && (
        <div>
          <span className="inline-block w-2 h-2 rounded-full bg-green-400 ml-1 align-middle" />
          آنلاین: {online.toLocaleString('fa-IR')} نفر
          {offline !== null && <> • آفلاین/رفته: {offline.toLocaleString('fa-IR')} نفر</>}
        </div>
      )}
    </div>
  );
}

function AppShell() {
  const { activePage, toastMessage } = useApp();

  useEffect(() => {
    try { applyWallpaper(localStorage.getItem('nezamyar_wallpaper') ?? 'default'); } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('nezamyar_logs') ?? '[]');
      const logs = Array.isArray(raw) ? raw : [];
      logs.push({ time: new Date().toLocaleString('fa-IR'), text: `ورود به بخش «${activePage}»` });
      localStorage.setItem('nezamyar_logs', JSON.stringify(logs.slice(-100)));
    } catch { /* ignore */ }
  }, [activePage]);

  useEffect(() => {
    try {
      const vip = localStorage.getItem('nezamyar_vip') === '1';
      document.body.classList.toggle('vip-gold', vip && activePage === 'habits');
    } catch { /* ignore */ }
  }, [activePage]);


  // 3D tilt: cards lean toward the cursor (desktop pointers only).
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    let current: HTMLElement | null = null;
    const reset = () => {
      if (current) { current.style.transform = ''; current = null; }
    };
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('main section, main article');
      if (el !== current) { reset(); current = el; }
      if (!el) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1100px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
      });
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', reset);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', reset);
      cancelAnimationFrame(raf);
      reset();
    };
  }, [activePage]);

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'matrix':
        return <EisenhowerMatrixPage />;
      case 'planner':
        return <DailyPlannerPage />;
      case 'calendar':
        return <CalendarPage />;
      case 'assistant':
        return <AriaAssistantPage />;
      case 'habits':
        return <HabitsLock />;
      case 'reports':
        return <ReportsPage />;
      case 'focus':
        return <FocusPage />;
      case 'music':
        return <MusicPage />;
      case 'support':
        return <SupportPage />;
      case 'admin':
        return <AdminPage />;
      case 'calculator':
        return <CalculatorPage />;
      case 'settings':
        return <SettingsPage />;
    }
  };

  return (
    <div className="min-h-screen flex bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Sidebar />

      <div key={activePage} className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0 page-enter">
        {renderPage()}
      </div>

      <TaskModal />
      <InstallButton />
      <VisitorCount />
      <OnboardingModal />
      <UpdateNewsModal />
      <WelcomeIntro />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 lg:bottom-5 left-5 z-50 p-3.5 rounded-md bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container font-label text-label-md flex items-center gap-2 shadow-lg modal-enter"
        >
          <Icon name="check_circle" className="text-[18px]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
