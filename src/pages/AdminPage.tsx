import { useEffect, useState } from 'react';
import { useApp } from '../store/AppContext';

const ADMIN_CODE = '9090';

type LogEntry = { time: string; text: string };

export function AdminPage() {
  const { tasks, habits, profile } = useApp();
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem('nezamyar_admin') === '1');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [visitors, setVisitors] = useState<string>('…');
  const [keys, setKeys] = useState<string[]>([]);

  const refresh = () => {
    try {
      const raw = JSON.parse(localStorage.getItem('nezamyar_logs') ?? '[]');
      setLogs(Array.isArray(raw) ? raw.slice(-50).reverse() : []);
    } catch { setLogs([]); }
    setKeys(Object.keys(localStorage).filter((k) => k.startsWith('nezamyar')));
    fetch('https://abacus.jasoncameron.dev/get/nezamyar-asha/visits')
      .then((r) => r.json())
      .then((d) => setVisitors(String(d.value ?? '?')))
      .catch(() => setVisitors('نامشخص'));
  };

  useEffect(() => { if (unlocked) refresh(); }, [unlocked]);

  const fa = (s: string | number) => String(s).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

  if (!unlocked) {
    return (
      <main className="flex-1 overflow-y-auto p-gutter-lg">
        <section className="max-w-sm mx-auto mt-10 rounded-3xl bg-white dark:bg-dark-surface-container p-6 shadow-xl text-center">
          <div className="text-5xl">🛡️</div>
          <h1 className="mt-3 font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">پنل ادمین</h1>
          <p className="mt-1 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">رمز ادمین رو بزن داش 👑</p>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') document.getElementById('admin-enter')?.click(); }}
            inputMode="numeric"
            dir="ltr"
            placeholder="••••"
            className="mt-4 w-full px-3.5 py-3 rounded-xl bg-light-surface-container dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-center text-xl tracking-[0.5em] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          />
          {error && <p className="mt-2 font-body text-body-sm text-red-500">{error}</p>}
          <button
            id="admin-enter"
            type="button"
            onClick={() => {
              const normalized = code.trim().replace(/[۰-۹]/g, (c) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c)));
              if (normalized === ADMIN_CODE) {
                sessionStorage.setItem('nezamyar_admin', '1');
                setUnlocked(true);
                setError('');
              } else setError('رمز اشتباهه داش ❌');
            }}
            className="mt-4 w-full py-3.5 rounded-2xl bg-gradient-to-l from-violet-600 to-teal-500 text-white font-label text-label-lg shadow-lg active:scale-[0.98] transition-all"
          >
            ورود به پنل 🚀
          </button>
        </section>
      </main>
    );
  }

  const doneTasks = tasks.filter((t) => t.completed).length;
  const vip = localStorage.getItem('nezamyar_vip') === '1';

  const stat = (label: string, value: string) => (
    <div className="rounded-2xl bg-light-surface-container dark:bg-dark-surface p-4 text-center">
      <div className="text-2xl font-black text-light-on-surface dark:text-dark-on-surface">{fa(value)}</div>
      <div className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">{label}</div>
    </div>
  );

  return (
    <main className="flex-1 overflow-y-auto p-gutter-lg">
      <header className="mb-gutter-lg flex items-center justify-between flex-wrap gap-3">
        <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">🛡️ پنل ادمین نظم‌یار</h1>
        <button
          type="button"
          onClick={() => { sessionStorage.removeItem('nezamyar_admin'); setUnlocked(false); }}
          className="px-4 py-2 rounded-xl border border-red-300 text-red-500 font-label text-label-md"
        >
          خروج از پنل
        </button>
      </header>

      <section className="rounded-3xl bg-white dark:bg-dark-surface-container p-5 shadow-xl mb-5">
        <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-4">📊 آمار سایت (روی این دستگاه)</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stat('بازدیدکننده سایت', visitors)}
          {stat('کل کارها', String(tasks.length))}
          {stat('کار انجام‌شده', String(doneTasks))}
          {stat('عادت‌ها', String(habits.length))}
          {stat('نام کاربر', profile.name || '—')}
          {stat('دستیار', profile.assistantName || 'آریا')}
          {stat('حالت طلایی', vip ? 'فعال 👑' : 'خاموش')}
          {stat('داده ذخیره‌شده', `${keys.length} بخش`)}
        </div>
      </section>

      <section className="rounded-3xl bg-white dark:bg-dark-surface-container p-5 shadow-xl mb-5">
        <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-4">🧰 ابزارهای ادمین</h2>
        <div className="flex flex-wrap gap-2.5">
          <button type="button" onClick={refresh} className="px-4 py-2.5 rounded-xl bg-violet-600 text-white font-label text-label-md">🔄 تازه‌سازی آمار و لاگ</button>
          <button type="button" onClick={() => { localStorage.removeItem('nezamyar_intro_seen_v1'); alert('صفحه خوش‌آمد دوباره نشون داده می‌شه ✅'); }} className="px-4 py-2.5 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface">👋 نمایش دوباره خوش‌آمد</button>
          <button type="button" onClick={() => { localStorage.setItem('nezamyar_vip', vip ? '0' : '1'); refresh(); }} className="px-4 py-2.5 rounded-xl border border-amber-400 text-amber-600 font-label text-label-md">👑 {vip ? 'خاموش کردن طلایی' : 'روشن کردن طلایی'}</button>
          <button type="button" onClick={() => { localStorage.removeItem('nezamyar_logs'); refresh(); }} className="px-4 py-2.5 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface">🧹 پاک کردن لاگ‌ها</button>
          <button type="button" onClick={() => { if (window.confirm('همه اطلاعات سایت روی این دستگاه پاک بشه؟')) { keys.forEach((k) => localStorage.removeItem(k)); window.location.reload(); } }} className="px-4 py-2.5 rounded-xl border border-red-400 text-red-500 font-label text-label-md">🗑️ پاک کردن همه اطلاعات</button>
        </div>
      </section>

      <section className="rounded-3xl bg-white dark:bg-dark-surface-container p-5 shadow-xl">
        <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-4">📜 لاگ‌های سایت</h2>
        {logs.length === 0 ? (
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">هنوز لاگی ثبت نشده؛ توی سایت بچرخ تا اینجا نشون داده بشه.</p>
        ) : (
          <ul className="space-y-2">
            {logs.map((log, i) => (
              <li key={i} className="flex items-center justify-between gap-3 rounded-xl bg-light-surface-container dark:bg-dark-surface px-3.5 py-2.5">
                <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">{log.text}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap" dir="ltr">{log.time}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
