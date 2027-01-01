interface Track {
  src: string;
  title: string;
  artist: string;
  fa: string;
  emoji: string;
}

const TRACKS: Track[] = [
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

export function MusicPage() {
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

      <div className="grid gap-gutter-md sm:grid-cols-2">
        {TRACKS.map((track) => (
          <section
            key={track.src}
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
            <audio controls preload="none" src={track.src} className="mt-3 w-full" aria-label={track.fa} onPlay={(e) => pauseOthers(e.currentTarget)} />
          </section>
        ))}
      </div>

      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-5">
        اجراها از منابع آزاد (Wikimedia Commons و Kevin MacLeod / incompetech.com با مجوز Creative Commons) پخش می‌شن.
      </p>
    </main>
  );
}
