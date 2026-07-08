import { Sun, Moon } from 'lucide-react';
import { useThemeStore } from '@/hooks/useThemeStore';
import { cn } from '@/shared/lib/utils';

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle = ({ className }: ThemeToggleProps) => {
  const { theme, setTheme } = useThemeStore();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors",
        className
      )}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun size={20} className="text-gray-200" />
      ) : (
        <Moon size={20} className="text-gray-800 dark:text-gray-200" />
      )}
    </button>
  );
};
