import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

type Theme = 'light' | 'dark';
interface QuizScore { score: number; total: number }

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  completed: string[];
  isCompleted: (key: string) => boolean;
  toggleCompleted: (key: string) => void;
  resetProgress: () => void;
  bookmarks: string[];
  isBookmarked: (key: string) => boolean;
  toggleBookmark: (key: string) => void;
  quizScores: Record<string, QuizScore>;
  saveQuizScore: (moduleId: string, score: number, total: number) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage<Theme>('wde-theme', 'light');
  const [completed, setCompleted] = useLocalStorage<string[]>('wde-completed', []);
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>('wde-bookmarks', []);
  const [quizScores, setQuizScores] = useLocalStorage<Record<string, QuizScore>>('wde-quiz-scores', {});
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [setTheme]);
  const toggleCompleted = useCallback(
    (key: string) => setCompleted((c) => (c.includes(key) ? c.filter((k) => k !== key) : [...c, key])),
    [setCompleted],
  );
  const toggleBookmark = useCallback(
    (key: string) => setBookmarks((b) => (b.includes(key) ? b.filter((k) => k !== key) : [...b, key])),
    [setBookmarks],
  );
  const resetProgress = useCallback(() => {
    setCompleted([]);
    setQuizScores({});
  }, [setCompleted, setQuizScores]);
  const saveQuizScore = useCallback(
    (moduleId: string, score: number, total: number) =>
      setQuizScores((s) => ({ ...s, [moduleId]: s[moduleId] && s[moduleId].score > score ? s[moduleId] : { score, total } })),
    [setQuizScores],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      theme, toggleTheme, completed,
      isCompleted: (k) => completed.includes(k), toggleCompleted, resetProgress,
      bookmarks, isBookmarked: (k) => bookmarks.includes(k), toggleBookmark,
      quizScores, saveQuizScore, searchOpen, setSearchOpen,
    }),
    [theme, toggleTheme, completed, toggleCompleted, resetProgress, bookmarks, toggleBookmark, quizScores, saveQuizScore, searchOpen],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
