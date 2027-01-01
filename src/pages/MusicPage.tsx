import { useState } from 'react';

export interface Track {
  src: string;
  title: string;
  artist: string;
  fa: string;
  emoji: string;
}

const FOREIGN_RELAX: Track[] = [
  {
    src: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Gymnopedie%20No%201.mp3',
    title: 'Gymnopédie No. 1',
    artist: 'Erik Satie',
    fa: 'ژیمنوپدی شماره ۱ — اریک ساتی',
    emoji: '🕊️',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Chopin.Nocturne.Es-Dur.opus.9.2.ogg/Chopin.Nocturne.Es-Dur.opus.9.2.ogg.mp3',
    title: 'Nocturne Op. 9 No. 2',
    artist: 'Frédéric Chopin',
    fa: 'نوکتورن — فردریک شوپن',
    emoji: '🎹',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/e/eb/Beethoven_Moonlight_1st_movement.ogg/Beethoven_Moonlight_1st_movement.ogg.mp3',
    title: 'Moonlight Sonata (1st movement)',
    artist: 'Ludwig van Beethoven',
    fa: 'سونات مهتاب — بتهوون',
    emoji: '🌙',
  },
  {
    src: 'https://archive.org/download/50_best_loved_works_by_debussy/011_suite%20bergamasque_iii%20clair%20de%20lune.mp3',
    title: 'Clair de Lune',
    artist: 'Claude Debussy',
    fa: 'نور ماه — کلود دبوسی',
    emoji: '✨',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b6/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_01_Prelude_No._1_in_C_major%2C_BWV_846.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_01_Prelude_No._1_in_C_major%2C_BWV_846.ogg.mp3',
    title: 'Prelude in C Major, BWV 846',
    artist: 'Johann Sebastian Bach',
    fa: 'پرلود در دو ماژور — یوهان سباستین باخ',
    emoji: '🌿',
  },
];

const IRANIAN_RELAX: Track[] = [
  { src: 'https://archive.org/download/santur-faramarz-payvar/01Dastgah_Shur.mp3', title: 'Dastgah Shur', artist: 'Faramarz Payvar', fa: 'دستگاه شور — فرامرز پایور (سنتور)', emoji: '🪕' },
  { src: 'https://archive.org/download/santur-faramarz-payvar/02Dastgah_Homayoun.mp3', title: 'Dastgah Homayoun', artist: 'Faramarz Payvar', fa: 'دستگاه همایون — فرامرز پایور', emoji: '🌿' },
  { src: 'https://archive.org/download/santur-faramarz-payvar/05Daramad.mp3', title: 'Daramad', artist: 'Faramarz Payvar', fa: 'درآمد — فرامرز پایور', emoji: '🕊️' },
  { src: 'https://archive.org/download/santur-faramarz-payvar/04Khavaran.mp3', title: 'Khavaran', artist: 'Faramarz Payvar', fa: 'خاوران — فرامرز پایور', emoji: '✨' },
];

const NORMAL_SONGS: Track[] = [
  { src: 'https://archive.org/download/Persian_201603/BABA%20KARAM.mp3', title: 'Baba Karam', artist: 'Iranian classic', fa: 'بابا کرم — آهنگ قدیمی ایرانی', emoji: '🎤' },
  { src: 'https://archive.org/download/Persian_201603/Age%20Eshgh%20Hamine.mp3', title: 'Age Eshgh Hamine', artist: 'Iranian classic', fa: 'اگه عشق همینه — آهنگ ایرانی', emoji: '❤️' },
  { src: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Carefree.mp3', title: 'Carefree', artist: 'Kevin MacLeod', fa: 'بی‌خیال و شاد — کوین مک‌لئود (خارجی)', emoji: '😊' },
  { src: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Wallpaper.mp3', title: 'Wallpaper', artist: 'Kevin MacLeod', fa: 'والپیپر — کوین مک‌لئود (خارجی)', emoji: '🎧' },
];

export const CATEGORIES: { title: string; desc: string; tracks: Track[] }[] = [
  { title: '🌿 آرامش‌بخش ایرانی', desc: 'سنتور و موسیقی سنتی ایرانی برای آرامش', tracks: IRANIAN_RELAX },
  { title: '🌙 آرامش‌بخش خارجی', desc: 'معروف‌ترین قطعات آرام کلاسیک دنیا', tracks: FOREIGN_RELAX },
  { title: '🎤 آهنگ‌های معمولی', desc: 'آهنگ‌های ایرانی و خارجی برای گوش دادن روزانه', tracks: NORMAL_SONGS },
];

export interface CustomTrack extends Track { cat: number }
export function loadCustomTracks(): CustomTrack[] {
  try { const v = JSON.parse(localStorage.getItem('nezamyar_custom_tracks') ?? '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
export function saveCustomTracks(t: CustomTrack[]) { try { localStorage.setItem('nezamyar_custom_tracks', JSON.stringify(t)); } catch { /* ignore */ } }
export function loadHiddenTracks(): string[] {
  try { const v = JSON.parse(localStorage.getItem('nezamyar_hidden_tracks') ?? '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
export function saveHiddenTracks(t: string[]) { try { localStorage.setItem('nezamyar_hidden_tracks', JSON.stringify(t)); } catch { /* ignore */ } }

function SuggestSong() {
  const [name, setName] = useState('');
  const [song, setSong] = useState('');
  const [link, setLink] = useState('');
  const [fileName, setFileName] = useState('');
  const [warn, setWarn] = useState('');
  const send = () => {
    if (!song.trim() && !fileName && !link.trim()) {
      setWarn('⚠️ اول اسم آهنگ رو بنویس یا فایل آهنگ رو انتخاب کن، بعد ارسال رو بزن.');
      return;
    }
    setWarn('');
    const body = [
      'سلام اشا،',
      '',
      `من ${name.trim() || 'یک بازدیدکننده'} هستم و می‌خوام این آهنگ به بخش موسیقی آرامش نظم‌یار اضافه بشه:`,
      '',
      `🎵 اسم آهنگ: ${song.trim() || fileName}`,
      link.trim() ? `🔗 لینک آهنگ: ${link.trim()}` : '',
      fileName ? `📎 فایل آهنگ (${fileName}) رو به همین ایمیل پیوست می‌کنم.` : '',
      '',
      'اگه تأییدش کردی، لطفاً به سایت اضافه‌اش کن. ممنون!',
    ].filter(Boolean).join('\n');
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=ashakeighobadi@gmail.com&su=${encodeURIComponent('پیشنهاد آهنگ برای نظم‌یار')}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  };
  const inputCls = 'w-full rounded-xl border border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface dark:bg-dark-surface px-3 py-2.5 font-body text-body-md text-light-on-surface dark:text-dark-on-surface';
  return (
    <section className="mt-6 rounded-2xl bg-white dark:bg-dark-surface-container p-4 shadow-md border border-light-outline-variant/40 dark:border-dark-outline-variant/40">
      <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">🎤 آهنگ خودت رو پیشنهاد بده</h2>
      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
        آهنگی داری که دوست داری توی سایت باشه؟ اسمش رو بنویس یا فایلش رو انتخاب کن و ارسال رو بزن؛ برای اشا ایمیل می‌شه و اگه تأییدش کنه به سایت اضافه می‌شه ✅
      </p>
      <div className="grid gap-3 mt-3 sm:grid-cols-2">
        <input className={inputCls} placeholder="اسمت (اختیاری)" value={name} onChange={(e) => setName(e.target.value)} />
        <input className={inputCls} placeholder="اسم آهنگ و خواننده" value={song} onChange={(e) => setSong(e.target.value)} />
        <input className={inputCls} placeholder="لینک آهنگ (اگه داری)" dir="ltr" value={link} onChange={(e) => setLink(e.target.value)} />
        <label className={inputCls + ' cursor-pointer text-center'}>
          {fileName ? `🎵 ${fileName}` : '📁 انتخاب فایل آهنگ'}
          <input type="file" accept="audio/*" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')} />
        </label>
      </div>
      {fileName && (
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
          📎 وقتی صفحه ایمیل باز شد، فایل آهنگ رو با دکمه پیوست (📎) به ایمیل اضافه کن و بعد ارسال رو بزن.
        </p>
      )}
      {warn && <p className="font-body text-body-sm mt-2">{warn}</p>}
      <button onClick={send} className="mt-3 rounded-xl bg-light-primary dark:bg-dark-primary text-white px-5 py-2.5 font-label text-label-md shadow">
        📩 ارسال برای اشا
      </button>
    </section>
  );
}

export function MusicPage() {
  const [custom] = useState<CustomTrack[]>(loadCustomTracks);
  const [hidden] = useState<string[]>(loadHiddenTracks);
  const pauseOthers = (current: HTMLAudioElement) => {
    document.querySelectorAll('audio').forEach((a) => { if (a !== current) a.pause(); });
  };
  return (
    <main className="flex-1 overflow-y-auto p-gutter-lg">
      <header className="mb-gutter-lg">
        <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">🎵 موسیقی آرامش</h1>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
          چند تا از معروف‌ترین آهنگ‌های آرامش‌بخش دنیا، فقط صدا و بدون ویدیو. روی پخش بزن، گوش بده و آروم بگیر 🌿
        </p>
      </header>

      {CATEGORIES.map((cat, catIdx) => (
        <div key={cat.title} className="mb-8">
          <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">{cat.title}</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-3">{cat.desc}</p>
          <div className="grid gap-gutter-md sm:grid-cols-2">
            {[...cat.tracks, ...custom.filter((t) => t.cat === catIdx)].filter((t) => !hidden.includes(t.src)).map((track) => (
              <section
                key={track.src}
                className="rounded-2xl bg-white dark:bg-dark-surface-container p-4 shadow-md border border-light-outline-variant/40 dark:border-dark-outline-variant/40"
              >
                <div className="flex items-center gap-3">
                  <span className="text-4xl" aria-hidden="true">{track.emoji}</span>
                  <div className="min-w-0">
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">{track.fa}</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" dir="ltr">
                      {track.title} — {track.artist}
                    </p>
                  </div>
                </div>
                <audio controls preload="none" src={track.src} className="mt-3 w-full" aria-label={track.fa} onPlay={(e) => pauseOthers(e.currentTarget)} />
              </section>
            ))}
          </div>
        </div>
      ))}

      <SuggestSong />

      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-5">
        اجراها از منابع آزاد (Wikimedia Commons و Kevin MacLeod / incompetech.com با مجوز Creative Commons) پخش می‌شن.
      </p>
    </main>
  );
}
