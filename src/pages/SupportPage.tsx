import { useState } from 'react';

const SUPPORT_EMAIL = 'ashakeighobadi@gmail.com';

export function SupportPage() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const send = () => {
    if (!message.trim()) { setSent(true); return; }
    const subject = encodeURIComponent('پیام پشتیبانی نظم‌یار');
    const bodyText = `سلام اشا،\n\n${message}\n\n— ${name || 'یک کاربر نظم‌یار'}`;
    const body = encodeURIComponent(bodyText);
    navigator.clipboard?.writeText(bodyText).catch(() => {});
    setSent(true);
    window.location.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${SUPPORT_EMAIL}&su=${subject}&body=${body}`;
  };

  return (
    <main className="flex-1 overflow-y-auto p-gutter-lg">
      <header className="mb-gutter-lg text-center">
        <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">🛟 پشتیبانی نظم‌یار</h1>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
          اگه توی سایت به مشکلی خوردی یا پیشنهادی داری، اینجا بنویس تا اشا خودش مشکلت رو حل کنه 💪
        </p>
      </header>

      <section className="max-w-md mx-auto rounded-3xl bg-white dark:bg-dark-surface-container p-6 shadow-xl">
        <label className="block font-label text-label-md text-light-on-surface dark:text-dark-on-surface mb-1.5">اسمت چیه؟</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="مثلاً سارا محمدی"
          className="w-full px-3.5 py-3 rounded-xl bg-light-surface-container dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        />
        <label className="block font-label text-label-md text-light-on-surface dark:text-dark-on-surface mt-4 mb-1.5">مشکلت چیه؟</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          placeholder="مشکل رو کامل توضیح بده؛ مثلاً کدوم بخش سایت کار نمی‌کنه…"
          className="w-full px-3.5 py-3 rounded-xl bg-light-surface-container dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 resize-none"
        />
        <button
          type="button"
          onClick={send}
          className="mt-5 w-full py-3.5 rounded-2xl bg-gradient-to-l from-violet-600 to-teal-500 text-white font-label text-label-lg shadow-lg hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-40"
        >
          📩 بفرست برای اشا
        </button>
        {sent && (
          <p className="mt-4 text-center font-body text-body-sm text-teal-600 dark:text-teal-300">
            {message.trim() ? '✅ داره جیمیل باز می‌شه؛ اونجا فقط دکمه ارسال رو بزن.' : '⚠️ اول مشکلت رو توی کادر بالا بنویس، بعد دکمه رو بزن.'}
          </p>
        )}
        <p className="mt-4 text-center font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          یا مستقیم به این ایمیل پیام بده:
        </p>
        <button
          type="button"
          dir="ltr"
          onClick={() => { navigator.clipboard?.writeText(SUPPORT_EMAIL).catch(() => {}); setCopied(true); }}
          className="mt-1 w-full py-2.5 rounded-xl border border-dashed border-violet-400 font-label text-label-md text-violet-600 dark:text-violet-300"
        >
          {copied ? '✅ کپی شد!' : `📧 ${SUPPORT_EMAIL}`}
        </button>
        <p className="mt-4 text-center font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          سازنده: اشا کیقبادی 👑 دستیارش: میوز
        </p>
      </section>
    </main>
  );
}
