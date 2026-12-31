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
  const [installed] = useState(
    () => window.matchMedia('(display-mode: standalone)').matches,
  );

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (installed) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      {showHelp && (
        <div className="max-w-xs p-4 rounded-2xl bg-white dark:bg-[#1e1e2e] text-light-on-surface dark:text-dark-on-surface shadow-xl text-sm leading-7">
          <p className="font-bold mb-1">نصب نظم‌یار روی کامپیوتر</p>
          <p>در کروم: منوی ⋮ بالا سمت راست ← «ذخیره و اشتراک‌گذاری» ← «نصب صفحه به‌عنوان برنامه».</p>
          <p>در اج: منوی ⋯ ← «برنامه‌ها» ← «نصب این سایت به‌عنوان برنامه».</p>
          <p>بعد از نصب، آیکون نظم‌یار روی دسکتاپ می‌آید و مستقیم بازش می‌کنی.</p>
        </div>
      )}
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
        <span>نصب برنامه روی کامپیوتر</span>
      </button>
      <button
        type="button"
        onClick={downloadSetupFile}
        className="px-4 py-3 rounded-full bg-white text-[#583cb4] border-2 border-[#583cb4] font-label text-label-md flex items-center gap-2 shadow-lg hover:bg-[#efeaff] transition-colors"
      >
        <Icon name="file_download" className="text-[20px]" />
        <span>دانلود فایل نصب</span>
      </button>
    </div>
  );
}

function AppShell() {
  const { activePage, toastMessage } = useApp();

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
        return <HabitsPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
    }
  };

  return (
    <div className="min-h-screen flex bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {renderPage()}
      </div>

      <TaskModal />
      <InstallButton />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 p-3.5 rounded-md bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container font-label text-label-md flex items-center gap-2 shadow-lg modal-enter"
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
