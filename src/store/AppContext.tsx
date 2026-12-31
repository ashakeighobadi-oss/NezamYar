import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type {
  Habit,
  NotificationPrefs,
  PageId,
  Profile,
  Quadrant,
  Task,
  TaskModalOptions,
  ThemeMode,
  TimeBlock,
} from '../types';
import { getPriorityForQuadrant, isTodayTask, TODAY_DAY, TODAY_KEY, TODAY_MONTH, TODAY_WEEKDAY_INDEX, TODAY_YEAR, toFa } from '../utils/persian';

const TASKS_KEY = 'nezamyar_tasks';
const HABITS_KEY = 'nezamyar_habits';
const THEME_KEY = 'nezamyar_theme';
const SIDEBAR_KEY = 'nezamyar_sidebar_collapsed';
const PROFILE_KEY = 'nezamyar_profile';
const NOTIFS_KEY = 'nezamyar_notifications';

const DEFAULT_PROFILE: Profile = {
  name: 'کاربر نظم‌یار',
  role: 'برنامه‌ریز شخصی',
  interests: '',
  dislikes: '',
  assistantName: 'آریا',
  onboarded: false,
};

const DEFAULT_NOTIFS: NotificationPrefs = {
  urgent: true,
  aria: true,
  habits: false,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

function normalizeTasks(raw: unknown): Task[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .map((item, idx) => {
      const q = (['q1', 'q2', 'q3', 'q4'].includes(String(item.quadrant))
        ? String(item.quadrant)
        : 'q2') as Quadrant;
      const tb = (['morning', 'afternoon', 'evening'].includes(String(item.timeBlock))
        ? String(item.timeBlock)
        : 'morning') as TimeBlock;
      return {
        id: String(item.id ?? `t-${Date.now()}-${idx}`),
        title: String(item.title ?? ''),
        description: item.description ? String(item.description) : '',
        quadrant: q,
        priority: String(item.priority ?? getPriorityForQuadrant(q)),
        deadline: String(item.deadline ?? `${toFa(TODAY_DAY)} ${TODAY_MONTH} ${TODAY_YEAR}`),
        day: Number(item.day) || TODAY_DAY,
        month: item.month ? String(item.month) : TODAY_MONTH,
        year: item.year ? String(item.year) : TODAY_YEAR,
        time: String(item.time ?? '۱۴:۰۰'),
        timeBlock: tb,
        category: String(item.category ?? 'کاری'),
        completed: Boolean(item.completed),
        createdAt: Number(item.createdAt) || Date.now(),
        completedAt: Number(item.completedAt) || undefined,
      };
    })
    .filter((t) => t.title.trim().length > 0);
}

function normalizeHabits(raw: unknown): Habit[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .map((item, idx) => ({
      id: String(item.id ?? `h-${Date.now()}-${idx}`),
      title: String(item.title ?? ''),
      streak: Math.max(0, Number(item.streak) || 0),
      doneToday: Boolean(item.doneToday),
      days:
        Array.isArray(item.days) && item.days.length === 7
          ? item.days.map(Boolean)
          : [false, false, false, false, false, false, false],
    }))
    .filter((h) => h.title.trim().length > 0);
}

export type ClearScope = 'completed' | 'all' | Quadrant;

interface AppContextValue {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  sidebarCollapsed: boolean;
  toggleSidebarCollapsed: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  profile: Profile;
  saveProfile: (next: Profile) => void;
  notifications: NotificationPrefs;
  saveNotifications: (next: NotificationPrefs) => void;
  tasks: Task[];
  addTask: (input: Omit<Task, 'id' | 'createdAt' | 'completed'>) => Task;
  updateTask: (id: string, patch: Partial<Omit<Task, 'id'>>) => void;
  toggleTask: (id: string) => void;
  moveTaskQuadrant: (id: string, quadrant: Quadrant) => void;
  moveTaskTimeBlock: (id: string, timeBlock: TimeBlock) => void;
  deleteTask: (id: string) => void;
  clearTasks: (scope: ClearScope) => void;
  habits: Habit[];
  addHabit: (title: string) => void;
  toggleHabitToday: (id: string) => void;
  toggleHabitDay: (id: string, dayIndex: number) => void;
  deleteHabit: (id: string) => void;
  taskModal: TaskModalOptions | null;
  openTaskModal: (options?: Partial<TaskModalOptions>) => void;
  closeTaskModal: () => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [activePage, setActivePageState] = useState<PageId>('dashboard');
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SIDEBAR_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [profile, setProfile] = useState<Profile>(() => {
    const saved = readStorage<Partial<Profile> | null>(PROFILE_KEY, null);
    return {
      name: saved?.name?.trim() || DEFAULT_PROFILE.name,
      role: saved?.role?.trim() || DEFAULT_PROFILE.role,
      interests: saved?.interests || '',
      dislikes: saved?.dislikes || '',
      assistantName: saved?.assistantName?.trim() || 'آریا',
      onboarded: saved?.onboarded ?? false,
    };
  });

  const [notifications, setNotifications] = useState<NotificationPrefs>(() => {
    const saved = readStorage<Partial<NotificationPrefs> | null>(NOTIFS_KEY, null);
    return {
      urgent: saved?.urgent ?? DEFAULT_NOTIFS.urgent,
      aria: saved?.aria ?? DEFAULT_NOTIFS.aria,
      habits: saved?.habits ?? DEFAULT_NOTIFS.habits,
    };
  });

  const [tasks, setTasks] = useState<Task[]>(() =>
    normalizeTasks(readStorage<unknown>(TASKS_KEY, []))
  );
  const [habits, setHabits] = useState<Habit[]>(() => {
    const loaded = normalizeHabits(readStorage<unknown>(HABITS_KEY, []));
    // New day: clear doneToday and start a fresh week grid on Saturday.
    try {
      const lastDay = localStorage.getItem('nezamyar_habits_day');
      if (lastDay !== TODAY_KEY) {
        localStorage.setItem('nezamyar_habits_day', TODAY_KEY);
        if (lastDay) {
          return loaded.map((h) => ({
            ...h,
            doneToday: false,
            days: TODAY_WEEKDAY_INDEX === 0
              ? [false, false, false, false, false, false, false]
              : h.days.map((d, i) => (i === TODAY_WEEKDAY_INDEX ? false : d)),
          }));
        }
      }
    } catch { /* ignore */ }
    return loaded;
  });

  const [taskModal, setTaskModal] = useState<TaskModalOptions | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    writeStorage(TASKS_KEY, tasks);
  }, [tasks]);

  useEffect(() => {
    writeStorage(HABITS_KEY, habits);
  }, [habits]);

  // Keep open tabs in sync instead of overwriting each other.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === TASKS_KEY) setTasks(normalizeTasks(readStorage<unknown>(TASKS_KEY, [])));
      if (e.key === HABITS_KEY) setHabits(normalizeHabits(readStorage<unknown>(HABITS_KEY, [])));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Real reminders: notify about today's urgent tasks when enabled + permitted.
  useEffect(() => {
    if (!notifications.urgent || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;
    const due = tasks.filter((t) => !t.completed && t.quadrant === 'q1' && isTodayTask(t));
    if (due.length === 0) return;
    const key = `nezamyar_notified_${TODAY_KEY}`;
    try {
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, '1');
    } catch { /* ignore */ }
    new Notification('نظم‌یار — کارهای فوری امروز', {
      body: due.map((t) => t.title).join('، '),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notifications.urgent]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const setActivePage = useCallback((page: PageId) => {
    setActivePageState(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleSidebarCollapsed = useCallback(() => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SIDEBAR_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const saveProfile = useCallback(
    (next: Profile) => {
      setProfile((prev) => {
        const cleaned: Profile = {
          ...prev,
          ...next,
          name: next.name.trim() || DEFAULT_PROFILE.name,
          role: next.role.trim() || DEFAULT_PROFILE.role,
          assistantName: next.assistantName?.trim() || prev.assistantName || 'آریا',
        };
        writeStorage(PROFILE_KEY, cleaned);
        return cleaned;
      });
      showToast('اطلاعات پروفایل با موفقیت ذخیره شد.');
    },
    [showToast]
  );

  const saveNotifications = useCallback(
    (next: NotificationPrefs) => {
      if ((next.urgent || next.habits) && 'Notification' in window && Notification.permission === 'default') {
        void Notification.requestPermission();
      }
      setNotifications(next);
      writeStorage(NOTIFS_KEY, next);
      showToast('تنظیمات اعلان‌ها ذخیره شد.');
    },
    [showToast]
  );

  const addTask = useCallback((input: Omit<Task, 'id' | 'createdAt' | 'completed'>): Task => {
    const newTask: Task = {
      ...input,
      id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }, []);

  const updateTask = useCallback((id: string, patch: Partial<Omit<Task, 'id'>>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, completedAt: !t.completed ? Date.now() : undefined }
          : t
      )
    );
  }, []);

  const moveTaskQuadrant = useCallback((id: string, quadrant: Quadrant) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, quadrant, priority: getPriorityForQuadrant(quadrant) }
          : t
      )
    );
  }, []);

  const moveTaskTimeBlock = useCallback((id: string, timeBlock: TimeBlock) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, timeBlock } : t))
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const clearTasks = useCallback(
    (scope: ClearScope) => {
      setTasks((prev) => {
        if (scope === 'all') return [];
        if (scope === 'completed') return prev.filter((t) => !t.completed);
        return prev.filter((t) => t.quadrant !== scope);
      });
      showToast('اطلاعات انتخاب‌شده با موفقیت پاک‌سازی شد.');
    },
    [showToast]
  );

  const addHabit = useCallback((title: string) => {
    const cleaned = title.trim();
    if (!cleaned) return;
    setHabits((prev) => [
      {
        id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: cleaned,
        streak: 0,
        doneToday: false,
        days: [false, false, false, false, false, false, false],
      },
      ...prev,
    ]);
  }, []);

  const toggleHabitToday = useCallback((id: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const doneToday = !h.doneToday;
        const days = [...h.days];
        days[TODAY_WEEKDAY_INDEX] = doneToday;
        return {
          ...h,
          doneToday,
          streak: Math.max(0, h.streak + (doneToday ? 1 : -1)),
          days,
        };
      })
    );
  }, []);

  const toggleHabitDay = useCallback((id: string, dayIndex: number) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const days = [...h.days];
        const nextVal = !days[dayIndex];
        days[dayIndex] = nextVal;
        const streakDelta = nextVal ? 1 : -1;
        return {
          ...h,
          days,
          doneToday: dayIndex === TODAY_WEEKDAY_INDEX ? nextVal : h.doneToday,
          streak: Math.max(0, h.streak + streakDelta),
        };
      })
    );
  }, []);

  const deleteHabit = useCallback((id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const openTaskModal = useCallback((options?: Partial<TaskModalOptions>) => {
    setTaskModal({
      mode: options?.mode ?? 'create',
      task: options?.task,
      quadrant: options?.quadrant ?? 'q1',
      day: options?.day ?? TODAY_DAY,
      timeBlock: options?.timeBlock ?? 'afternoon',
      time: options?.time,
    });
  }, []);

  const closeTaskModal = useCallback(() => {
    setTaskModal(null);
  }, []);

  return (
    <AppContext.Provider
      value={{
        activePage,
        setActivePage,
        theme,
        setTheme,
        toggleTheme,
        sidebarCollapsed,
        toggleSidebarCollapsed,
        mobileMenuOpen,
        setMobileMenuOpen,
        profile,
        saveProfile,
        notifications,
        saveNotifications,
        tasks,
        addTask,
        updateTask,
        toggleTask,
        moveTaskQuadrant,
        moveTaskTimeBlock,
        deleteTask,
        clearTasks,
        habits,
        addHabit,
        toggleHabitToday,
        toggleHabitDay,
        deleteHabit,
        taskModal,
        openTaskModal,
        closeTaskModal,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
