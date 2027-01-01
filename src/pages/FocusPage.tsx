import { useEffect, useRef, useState } from 'react';

const MODES = [
  { id: 'focus', label: 'تمرکز 🎯', minutes: 25 },
  { id: 'short', label: 'استراحت کوتاه ☕', minutes: 5 },
  { id: 'long', label: 'استراحت بلند 🌿', minutes: 15 },
] as const;

type SavedTimer = { modeId: string; endAt: number | null; secondsLeft: number };

function loadSaved(): SavedTimer | null {
  try {
    const raw = JSON.parse(localStorage.getItem('nezamyar_timer') ?? 'null');
    return raw && typeof raw.secondsLeft === 'number' ? raw : null;
  } catch { return null; }
}

export function FocusPage() {
  const saved = loadSaved();
  const [mode, setMode] = useState<(typeof MODES)[number]>(() => MODES.find((m) => m.id === saved?.modeId) ?? MODES[0]);
  const [secondsLeft, setSecondsLeft] = useState(() => {
    if (!saved) return MODES[0].minutes * 60;
    if (saved.endAt) return Math.max(0, Math.round((saved.endAt - Date.now()) / 1000));
    return saved.secondsLeft;
  });
  const [running, setRunning] = useState(() => Boolean(saved?.endAt && saved.endAt > Date.now()));
  const [doneToday, setDoneToday] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('nezamyar_focus') ?? '{}');
      return raw.day === new Date().toDateString() ? Number(raw.count) || 0 : 0;
    } catch { return 0; }
  });
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('nezamyar_timer', JSON.stringify({
        modeId: mode.id,
        endAt: running ? Date.now() + secondsLeft * 1000 : null,
        secondsLeft,
      }));
    } catch { /* ignore */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, mode]);

  useEffect(() => {
    if (!running) return;
    const endAt = Date.now() + secondsLeft * 1000;
    const tick = () => setSecondsLeft(Math.max(0, Math.round((endAt - Date.now()) / 1000)));
    const timer = window.setInterval(tick, 500);
    const onVisible = () => { if (!document.hidden) tick(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', onVisible); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  useEffect(() => {
    if (secondsLeft !== 0 || !running) return;
    setRunning(false);
    try {
      audioRef.current = audioRef.current ?? new AudioContext();
      const ctx = audioRef.current;
      [880, 1100, 1320].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.25);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.25 + 0.4);
        osc.connect(gain).connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.25);
        osc.stop(ctx.currentTime + i * 0.25 + 0.45);
      });
    } catch { /* ignore */ }
    if (mode.id === 'focus') {
      const count = doneToday + 1;
      setDoneToday(count);
      try { localStorage.setItem('nezamyar_focus', JSON.stringify({ day: new Date().toDateString(), count })); } catch { /* ignore */ }
    }
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(mode.id === 'focus' ? 'آفرین! تمرکزت تموم شد 🎉' : 'استراحت تموم شد، برگرد سر کار 💪');
    }
  }, [secondsLeft, running, mode, doneToday]);

  const pick = (m: (typeof MODES)[number]) => {
    setMode(m);
    setSecondsLeft(m.minutes * 60);
    setRunning(false);
  };

  const total = mode.minutes * 60;
  const pct = Math.round(((total - secondsLeft) / total) * 100);
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const fa = (s: string) => s.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

  return (
    <main className="flex-1 overflow-y-auto p-gutter-lg">
      <header className="mb-gutter-lg text-center">
        <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">⏱️ تایمر تمرکز</h1>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
          ۲۵ دقیقه فقط روی یک کار تمرکز کن، بعد ۵ دقیقه استراحت. همین‌جوری عقب نمی‌افتی 🚀
        </p>
      </header>

      <section className="max-w-md mx-auto rounded-3xl bg-white dark:bg-dark-surface-container p-6 shadow-xl text-center">
        <div className="flex gap-2 justify-center flex-wrap">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => pick(m)}
              className={`px-3.5 py-2 rounded-full font-label text-label-md transition-all ${mode.id === m.id ? 'bg-gradient-to-l from-violet-600 to-teal-500 text-white shadow' : 'bg-light-surface-container dark:bg-dark-surface text-light-on-surface-variant dark:text-dark-on-surface-variant'}`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="my-6 text-7xl font-black tabular-nums text-light-on-surface dark:text-dark-on-surface" dir="ltr">
          {fa(mm)}:{fa(ss)}
        </div>

        <div className="h-3 rounded-full bg-light-surface-container dark:bg-dark-surface overflow-hidden">
          <div className="h-full bg-gradient-to-l from-violet-600 to-teal-400 transition-all duration-1000" style={{ width: `${pct}%` }} />
        </div>

        <div className="mt-6 flex gap-3 justify-center">
          <button
            type="button"
            onClick={() => {
              if (secondsLeft === 0) setSecondsLeft(mode.minutes * 60);
              setRunning((r) => !r);
              if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
            }}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-l from-violet-600 to-teal-500 text-white font-label text-label-lg shadow-lg hover:opacity-90 active:scale-95 transition-all"
          >
            {running ? '⏸️ نگه دار' : '▶️ شروع کن'}
          </button>
          <button
            type="button"
            onClick={() => pick(mode)}
            className="px-6 py-3.5 rounded-2xl border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg text-light-on-surface dark:text-dark-on-surface active:scale-95 transition-all"
          >
            🔄 از اول
          </button>
        </div>

        <p className="mt-6 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          امروز {fa(String(doneToday))} دور تمرکز کامل کردی {'🍅'.repeat(Math.min(doneToday, 8))}
        </p>
        <p className="mt-2 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          نکته: موقع تمرکز می‌تونی از بخش «موسیقی آرامش» یه آهنگ هم پخش کنی 🎵
        </p>
      </section>
    </main>
  );
}
