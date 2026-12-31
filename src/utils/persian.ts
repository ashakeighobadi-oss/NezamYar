import type { Quadrant, TimeBlock } from '../types';

export const JALALI_MONTHS = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند',
] as const;

function faDigitsToNumber(s: string): number {
  return Number(s.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))));
}

const todayParts = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  day: 'numeric', month: 'long', year: 'numeric', weekday: 'long',
}).formatToParts(new Date());
const part = (type: string) => todayParts.find((p) => p.type === type)?.value ?? '';

export const TODAY_DAY = faDigitsToNumber(part('day')) || 1;
export const TODAY_MONTH = part('month') || 'دی';
export const TODAY_MONTH_INDEX = Math.max(0, JALALI_MONTHS.indexOf(TODAY_MONTH as never));
export const TODAY_YEAR_NUM = faDigitsToNumber(part('year')) || 1405;
export const TODAY_YEAR = String(TODAY_YEAR_NUM).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
export const TODAY_WEEKDAY = part('weekday');
export const TODAY_FULL_LABEL = `${TODAY_WEEKDAY} ${String(TODAY_DAY).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])} ${TODAY_MONTH} ${TODAY_YEAR}`;
export const TODAY_SHORT_LABEL = `امروز: ${String(TODAY_DAY).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])} ${TODAY_MONTH}`;
export const TODAY_KEY = `${TODAY_YEAR_NUM}-${TODAY_MONTH_INDEX + 1}-${TODAY_DAY}`;
// Saturday-first index (شنبه=0 ... جمعه=6)
export const TODAY_WEEKDAY_INDEX = Math.max(0, ['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنج‌شنبه','جمعه'].indexOf(TODAY_WEEKDAY));

export const JALALI_YEARS = [TODAY_YEAR, String(TODAY_YEAR_NUM + 1).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])] as const;

export function isLeapJalali(year: number): boolean {
  const r = ((year - 474) % 2820 + 2820) % 2820;
  return (((r + 38) * 31) % 128) < 31;
}
export function daysInJalaliMonth(year: number, monthIndex: number): number {
  if (monthIndex < 6) return 31;
  if (monthIndex < 11) return 30;
  return isLeapJalali(year) ? 30 : 29;
}
// Weekday (Saturday=0) of the 1st of a Jalali month, via day-count from a known anchor:
// 1 Farvardin 1405 = Saturday 21 March 2026.
export function jalaliMonthStartWeekday(year: number, monthIndex: number): number {
  let days = 0;
  if (year >= 1405) {
    for (let y = 1405; y < year; y++) days += isLeapJalali(y) ? 366 : 365;
  } else {
    for (let y = year; y < 1405; y++) days -= isLeapJalali(y) ? 366 : 365;
  }
  for (let m = 0; m < monthIndex; m++) days += daysInJalaliMonth(year, m);
  return ((days % 7) + 7) % 7;
}
export function isTodayTask(t: { day?: number; month?: string; year?: string }): boolean {
  return Number(t.day) === TODAY_DAY && (t.month ?? TODAY_MONTH) === TODAY_MONTH &&
    (!t.year || t.year === TODAY_YEAR);
}
export const TASK_CATEGORIES = [
  'پروژه نظم‌یار',
  'کاری',
  'شخصی',
  'یادگیری',
  'سلامت',
  'مدیریت',
  'محصول',
] as const;

export const WEEKDAY_FULL = [
  'شنبه',
  'یکشنبه',
  'دوشنبه',
  'سه‌شنبه',
  'چهارشنبه',
  'پنج‌شنبه',
  'جمعه',
] as const;

export const HABIT_DAY_LABELS = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'] as const;

export function toFa(value: string | number): string {
  return String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

export function toEnDigits(value: string): string {
  return value.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'س‌ا';
  if (parts.length === 1) return parts[0].slice(0, 1);
  return `${parts[0].slice(0, 1)}\u200c${parts[parts.length - 1].slice(0, 1)}`;
}

export function getQuadrantFromFlags(isImportant: boolean, isUrgent: boolean): Quadrant {
  if (isImportant && isUrgent) return 'q1';
  if (isImportant && !isUrgent) return 'q2';
  if (!isImportant && isUrgent) return 'q3';
  return 'q4';
}

export function getQuadrantFlags(quadrant: Quadrant): { isImportant: boolean; isUrgent: boolean } {
  return {
    isImportant: quadrant === 'q1' || quadrant === 'q2',
    isUrgent: quadrant === 'q1' || quadrant === 'q3',
  };
}

export function getPriorityForQuadrant(quadrant: Quadrant): string {
  if (quadrant === 'q1') return 'بالا';
  if (quadrant === 'q2') return 'متوسط';
  return 'عادی';
}

export interface QuadrantMeta {
  key: Quadrant;
  title: string;
  shortTitle: string;
  subtitle: string;
  previewText: string;
  icon: string;
  emptyText: string;
}

export const QUADRANT_META: Record<Quadrant, QuadrantMeta> = {
  q1: {
    key: 'q1',
    title: 'مهم و فوری: همین الان انجام بده.',
    shortTitle: 'مهم و فوری',
    subtitle: 'بحرانی و دارای مهلت نزدیک',
    previewText: 'جایگاه در ماتریس: مهم و فوری — همین الان انجام بده.',
    icon: 'bolt',
    emptyText: 'هیچ کار فوری و مهمی ثبت نشده است.',
  },
  q2: {
    key: 'q2',
    title: 'مهم و غیرفوری: برنامه‌ریزی کن.',
    shortTitle: 'برنامه‌ریزی',
    subtitle: 'اهداف راهبردی و رشد بلندمدت',
    previewText: 'جایگاه در ماتریس: مهم و غیرفوری — برنامه‌ریزی کن.',
    icon: 'event',
    emptyText: 'هنوز هدف یا برنامه‌ای اینجا نیست.',
  },
  q3: {
    key: 'q3',
    title: 'غیرمهم و فوری: واگذار کن.',
    shortTitle: 'واگذاری',
    subtitle: 'کارهای زمان‌گیر قابل تفویض',
    previewText: 'جایگاه در ماتریس: غیرمهم و فوری — واگذار کن.',
    icon: 'forward_to_inbox',
    emptyText: 'موردی برای واگذاری ثبت نشده است.',
  },
  q4: {
    key: 'q4',
    title: 'غیرمهم و غیرفوری: حذف کن.',
    shortTitle: 'حذف',
    subtitle: 'موارد کم‌اثر یا وقت‌گیر',
    previewText: 'جایگاه در ماتریس: غیرمهم و غیرفوری — حذف کن.',
    icon: 'spa',
    emptyText: 'این بخش کاملاً خالی و تمیز است.',
  },
};

export interface TimeBlockMeta {
  key: TimeBlock;
  title: string;
  range: string;
  badge: string;
  icon: string;
  emptyText: string;
}

export const TIME_BLOCK_META: Record<TimeBlock, TimeBlockMeta> = {
  morning: {
    key: 'morning',
    title: 'صبح',
    range: '۰۸:۰۰ تا ۱۲:۰۰',
    badge: 'اوج تمرکز',
    icon: 'wb_sunny',
    emptyText: 'برنامه صبح شما خالی است',
  },
  afternoon: {
    key: 'afternoon',
    title: 'بعدازظهر',
    range: '۱۲:۰۰ تا ۱۷:۰۰',
    badge: 'اجرایی',
    icon: 'light_mode',
    emptyText: 'برنامه بعدازظهر شما خالی است',
  },
  evening: {
    key: 'evening',
    title: 'عصر و شب',
    range: '۱۷:۰۰ تا ۲۱:۰۰',
    badge: 'شخصی',
    icon: 'nights_stay',
    emptyText: 'برنامه عصر و شب شما خالی است',
  },
};
