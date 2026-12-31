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

function InstallButton() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (!deferred) return null;

  return (
    <button
      type="button"
      onClick={async () => {
        await deferred.prompt();
        await deferred.userChoice;
        setDeferred(null);
      }}
      className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-full bg-[#583cb4] text-white font-label text-label-md flex items-center gap-2 shadow-lg hover:bg-[#4a3199] transition-colors"
    >
      <Icon name="download" className="text-[20px]" />
      <span>نصب برنامه روی کامپیوتر</span>
    </button>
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
