import { useState } from 'react';

interface Track {
  id: string;
  title: string;
  artist: string;
  fa: string;
  emoji: string;
}

const TRACKS: Track[] = [
  { id: '1e9B31FLT-s', title: 'Experience', artist: 'Ludovico Einaudi', fa: 'اکسپرینس — لودوویکو اینائودی', emoji: '🌊' },
  { id: 'sR2W2scFS4Y', title: 'Nuvole Bianche', artist: 'Ludovico Einaudi', fa: 'ابرهای سفید — لودوویکو اینائودی', emoji: '☁️' },
  { id: '7maJOI3QMu0', title: 'River Flows in You', artist: 'Yiruma', fa: 'رودخانه در تو جاری است — یروما', emoji: '🏞️' },
  { id: 'koHNsSLKSks', title: 'Clair de Lune', artist: 'Claude Debussy', fa: 'نور ماه — کلود دبوسی', emoji: '🌙' },
  { id: '7YX2UMXFtOQ', title: 'Gymnopédie No. 1', artist: 'Erik Satie', fa: 'ژیمنوپدی شماره ۱ — اریک ساتی', emoji: '🕊️' },
];

export function MusicPage() {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <main className="flex-1 overflow-y-auto p-gutter-lg">
      <header className="mb-gutter-lg">
        <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">🎵 موسیقی آرامش</h1>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
          چند تا از معروف‌ترین آهنگ‌های آرامش‌بخش دنیا. روی هرکدوم خواستی بزن، گوش بده و آروم بگیر 🌿
        </p>
      </header>

      <div className="grid gap-gutter-md sm:grid-cols-2">
        {TRACKS.map((track) => (
          <section
            key={track.id}
            className="rounded-2xl bg-white dark:bg-dark-surface-container p-4 shadow-md border border-light-outline-variant/40 dark:border-dark-outline-variant/40"
          >
            <div className="flex items-center gap-3">
              <span className="text-4xl" aria-hidden="true">{track.emoji}</span>
              <div className="min-w-0">
                <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">{track.fa}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" dir="ltr">
                  {track.title} — {track.artist}
                </p>
              </div>
            </div>

            {playing === track.id ? (
              <div className="mt-3 aspect-video w-full overflow-hidden rounded-xl bg-black">
                <iframe
                  title={`${track.title} — ${track.artist}`}
                  src={`https://www.youtube-nocookie.com/embed/${track.id}?autoplay=1&rel=0`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(track.id)}
                className="mt-3 w-full py-3 rounded-xl bg-gradient-to-l from-violet-600 to-teal-500 text-white font-label text-label-lg shadow hover:opacity-90 active:scale-[0.98] transition-all"
              >
                ▶️ پخش کن و آرامش بگیر
              </button>
            )}
          </section>
        ))}
      </div>

      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-5">
        نکته: آهنگ‌ها از یوتیوب پخش می‌شن؛ اگه پخش نشد، اینترنتت رو چک کن (ممکنه به فیلترشکن نیاز داشته باشه).
      </p>
    </main>
  );
}
