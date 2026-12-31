import { Header } from '../components/Header';
import { useApp } from '../store/AppContext';
import type { Quadrant } from '../types';
import { toFa } from '../utils/persian';

const QUADRANT_BARS: { key: Quadrant; label: string; colorClass: string }[] = [
  {
    key: 'q1',
    label: 'مهم و فوری (انجام بده)',
    colorClass: 'bg-light-error dark:bg-dark-error',
  },
  {
    key: 'q2',
    label: 'مهم و غیرفوری (برنامه‌ریزی کن)',
    colorClass: 'bg-light-purple dark:bg-dark-purple',
  },
  {
    key: 'q3',
    label: 'غیرمهم و فوری (واگذار کن)',
    colorClass: 'bg-light-warning dark:bg-dark-warning',
  },
  {
    key: 'q4',
    label: 'غیرمهم و غیرفوری (حذف کن)',
    colorClass: 'bg-light-turquoise dark:bg-dark-turquoise',
  },
];

export function ReportsPage() {
  const { tasks } = useApp();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const rate = total ? Math.round((completed / total) * 100) : 0;
  const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
  const now = Date.now();
  const doneAt = tasks.filter((t) => t.completed).map((t) => t.completedAt ?? t.createdAt);
  const weekCount = (weeksAgo: number) =>
    doneAt.filter((ts) => ts > now - (weeksAgo + 1) * WEEK_MS && ts <= now - weeksAgo * WEEK_MS).length;
  const weekCounts = [weekCount(3), weekCount(2), weekCount(1), weekCount(0)];
  const maxWeek = Math.max(...weekCounts, 1);
  const weeks = [
    { label: 'سه هفته پیش', count: weekCounts[0], pct: Math.max(4, Math.round((weekCounts[0] / maxWeek) * 95)), barClass: 'bg-light-navy-container dark:bg-dark-navy-container', textClass: 'text-light-on-surface-variant dark:text-dark-on-surface-variant' },
    { label: 'دو هفته پیش', count: weekCounts[1], pct: Math.max(4, Math.round((weekCounts[1] / maxWeek) * 95)), barClass: 'bg-light-navy-container dark:bg-dark-navy-container', textClass: 'text-light-on-surface-variant dark:text-dark-on-surface-variant' },
    { label: 'هفته گذشته', count: weekCounts[2], pct: Math.max(4, Math.round((weekCounts[2] / maxWeek) * 95)), barClass: 'bg-light-purple dark:bg-dark-purple', textClass: 'text-light-on-surface-variant dark:text-dark-on-surface-variant' },
    { label: 'این هفته', count: weekCounts[3], pct: Math.max(4, Math.round((weekCounts[3] / maxWeek) * 95)), barClass: 'bg-light-turquoise dark:bg-dark-turquoise', textClass: 'text-light-turquoise dark:text-dark-turquoise' },
  ];

  return (
    <>
      <Header
        title="گزارش‌ها و آمار"
        subtitle="تحلیل عملکرد روزانه، هفتگی و توزیع ماتریس آیزنهاور"
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Progress Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <article className="p-gutter-lg rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              کارهای تکمیل‌شده
            </span>
            <span className="font-headline text-headline-lg text-light-turquoise dark:text-dark-turquoise tabular-nums">
              {toFa(completed)} کار
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              بر اساس کارهای ثبت‌شده شما
            </span>
          </article>

          <article className="p-gutter-lg rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              کارهای در انتظار
            </span>
            <span className="font-headline text-headline-lg text-light-warning dark:text-dark-warning tabular-nums">
              {toFa(pending)} کار
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              آماده برنامه‌ریزی و اجرا
            </span>
          </article>

          <article className="p-gutter-lg rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              نرخ بهره‌وری کلی
            </span>
            <span className="font-headline text-headline-lg text-light-purple dark:text-dark-purple tabular-nums">
              {toFa(rate)}٪
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              نسبت کارهای انجام‌شده به کل
            </span>
          </article>
        </section>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <section className="lg:col-span-7 p-gutter-lg rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-gutter-lg">
            <header>
              <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                روند بهره‌وری هفتگی
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                مقایسه کارهای تکمیل‌شده در ۴ هفته اخیر
              </p>
            </header>

            <div className="grid grid-cols-4 gap-gutter-md items-end h-56 pt-4">
              {weeks.map((w) => (
                <div key={w.label} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className={`font-label text-label-md tabular-nums ${w.textClass}`}>
                    {toFa(w.count)}
                  </span>
                  <div
                    className={`w-full max-w-[56px] rounded-t-md transition-all duration-500 ${w.barClass}`}
                    style={{ height: `${w.pct}%` }}
                  />
                  <span className={`font-label text-label-sm whitespace-nowrap ${w.textClass}`}>
                    {w.label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 p-gutter-lg rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-gutter-md">
            <header>
              <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                توزیع ماتریس آیزنهاور
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                سهم هر ربع از کل کارهای ثبت‌شده
              </p>
            </header>

            <div className="flex flex-col gap-gutter-md pt-2">
              {QUADRANT_BARS.map((item) => {
                const count = tasks.filter((t) => t.quadrant === item.key).length;
                const pct = total ? Math.round((count / total) * 100) : 0;
                return (
                  <div key={item.key} className="flex flex-col gap-1.5">
                    <div className="flex justify-between font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      <span>{item.label}</span>
                      <span className="tabular-nums">{toFa(pct)}٪</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${item.colorClass}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
