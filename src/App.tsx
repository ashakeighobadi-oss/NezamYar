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
  const lines = [
    '@echo off',
    'title NezamYar Setup',
    'echo ============================================',
    'echo   NezamYar - Smart Planner - Setup',
    'echo   Creator: Asha Keighobadi',
    'echo ============================================',
    'echo.',
    'echo Installing NezamYar on your computer...',
    'powershell -NoProfile -ExecutionPolicy Bypass -Command "$url='https://ashakeighobadi-oss.github.io/NezamYar/'; $chrome=@("$env:ProgramFiles\Google\Chrome\Application\chrome.exe","${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe","$env:LocalAppData\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1; $edge=@("$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe","${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1; $browser=if($chrome){$chrome}else{$edge}; $ws=New-Object -ComObject WScript.Shell; foreach($dir in @([Environment]::GetFolderPath('Desktop'), [Environment]::GetFolderPath('Programs'))){ $lnk=$ws.CreateShortcut((Join-Path $dir 'NezamYar.lnk')); if($browser){ $lnk.TargetPath=$browser; $lnk.Arguments='--app='+$url } else { $lnk.TargetPath=$url }; $lnk.Description='NezamYar - Smart Planner'; $lnk.Save() }; Write-Host 'Shortcut created on Desktop and Start Menu.'"',
    'echo.',
    'echo Installation finished successfully!',
    'echo NezamYar icon is now on your Desktop.',
    'echo Press any key to open NezamYar...',
    'pause >nul',
    'start "" "%USERPROFILE%\Desktop\NezamYar.lnk"',
    '',
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'application/octet-stream' });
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
