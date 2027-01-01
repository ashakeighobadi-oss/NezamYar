import { useState } from 'react';

export const WALLPAPERS = [
  { id: 'default', label: 'پیش‌فرض 🌌', css: '' },
  { id: 'ocean', label: 'اقیانوس 🌊', css: 'radial-gradient(circle at 85% 15%, rgba(255,255,255,.25), transparent 40%), linear-gradient(160deg, #0a285a, #146e96 55%, #28b4aa)' },
  { id: 'sunset', label: 'غروب 🌅', css: 'radial-gradient(circle at 50% 75%, rgba(255,220,150,.55), transparent 45%), linear-gradient(160deg, #3c145a, #c8505a 55%, #faaa5a)' },
  { id: 'forest', label: 'جنگل 🌲', css: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,.18), transparent 40%), linear-gradient(160deg, #083228, #146e50 55%, #5ab478)' },
  { id: 'night', label: 'شب پرستاره ✨', css: 'radial-gradient(circle at 80% 10%, rgba(200,200,255,.3), transparent 35%), linear-gradient(160deg, #080a28, #1e1e5a 55%, #46328c)' },
  { id: 'rose', label: 'رز 🌸', css: 'radial-gradient(circle at 75% 20%, rgba(255,255,255,.3), transparent 40%), linear-gradient(160deg, #50143c, #b44678 55%, #fab4c8)' },
  { id: 'sand', label: 'ساحل 🏖️', css: 'radial-gradient(circle at 50% 90%, rgba(255,255,255,.4), transparent 45%), linear-gradient(160deg, #785028, #d2a064 55%, #fae1b4)' },
];

export function applyWallpaper(id: string) {
  const wp = WALLPAPERS.find((w) => w.id === id);
  document.body.style.backgroundImage = wp?.css ?? '';
  document.body.style.backgroundAttachment = 'fixed';
  document.body.style.backgroundSize = 'cover';
  document.body.classList.toggle('has-wallpaper', Boolean(wp?.css));
}

const KEYS = ['C', '⌫', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '±', '0', '.', '='];

export function CalculatorPage() {
  const [display, setDisplay] = useState('0');
  const [expr, setExpr] = useState('');
  const [wallpaper, setWallpaper] = useState(() => localStorage.getItem('nezamyar_wallpaper') ?? 'default');

  const fa = (s: string) => s.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

  const press = (key: string) => {
    if (key === 'C') { setDisplay('0'); setExpr(''); return; }
    if (key === '⌫') { setDisplay((d) => (d.length > 1 ? d.slice(0, -1) : '0')); return; }
    if (key === '±') { setDisplay((d) => (d.startsWith('-') ? d.slice(1) : d === '0' ? d : `-${d}`)); return; }
    if (key === '=') {
      try {
        const full = (expr + display).replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/%/g, '/100');
        if (!/^[0-9+\-*/.() ]+$/.test(full)) throw new Error('bad');
        const result = Function(`"use strict"; return (${full})`)() as number;
        setExpr(`${expr}${display} =`);
        setDisplay(String(Math.round(result * 1e10) / 1e10));
      } catch { setDisplay('خطا'); }
      return;
    }
    if (['+', '−', '×', '÷', '%'].includes(key)) {
      setExpr((e) => (display === 'خطا' ? e : `${e}${display}${key}`));
      setDisplay('0');
      return;
    }
    setDisplay((d) => {
      if (d === 'خطا' || d === '0') return key === '.' ? '0.' : key;
      if (key === '.' && d.includes('.')) return d;
      return d.length < 16 ? d + key : d;
    });
  };

  const pickWallpaper = (id: string) => {
    setWallpaper(id);
    try { localStorage.setItem('nezamyar_wallpaper', id); } catch { /* ignore */ }
    applyWallpaper(id);
  };

  return (
    <main className="flex-1 overflow-y-auto p-gutter-lg">
      <header className="mb-gutter-lg text-center">
        <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">🧮 ماشین حساب</h1>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">حساب و کتابت رو همین‌جا انجام بده</p>
      </header>

      <section className="max-w-sm mx-auto rounded-3xl bg-white/90 dark:bg-dark-surface-container/90 backdrop-blur p-5 shadow-xl">
        <div className="rounded-2xl bg-light-surface-container dark:bg-dark-surface px-4 py-4 text-left" dir="ltr">
          <div className="h-5 text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">{fa(expr)}</div>
          <div className="text-4xl font-black tabular-nums text-light-on-surface dark:text-dark-on-surface truncate">{fa(display)}</div>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2.5" dir="ltr">
          {KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => press(key)}
              className={`py-3.5 rounded-2xl font-label text-label-lg active:scale-95 transition-all ${
                key === '='
                  ? 'bg-gradient-to-l from-violet-600 to-teal-500 text-white shadow-lg'
                  : ['C', '⌫', '%', '÷', '×', '−', '+'].includes(key)
                    ? 'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-200'
                    : 'bg-light-surface-container dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              {fa(key)}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-2xl mx-auto mt-6 rounded-3xl bg-white/90 dark:bg-dark-surface-container/90 backdrop-blur p-5 shadow-xl">
        <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">🖼️ پس‌زمینه سایت</h2>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1 mb-4">یه پس‌زمینه آرامش‌بخش انتخاب کن؛ برای کل سایت اعمال می‌شه و یادش می‌مونه.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {WALLPAPERS.map((wp) => (
            <button
              key={wp.id}
              type="button"
              onClick={() => pickWallpaper(wp.id)}
              className={`rounded-2xl overflow-hidden border-2 transition-all active:scale-95 ${wallpaper === wp.id ? 'border-violet-500 shadow-lg' : 'border-transparent'}`}
            >
              <div className="h-20" style={{ backgroundImage: wp.css || 'linear-gradient(160deg,#583cb4,#14b8a6)', backgroundSize: 'cover' }} />
              <div className="py-2 font-label text-label-md bg-light-surface-container dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">{wp.label}</div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
