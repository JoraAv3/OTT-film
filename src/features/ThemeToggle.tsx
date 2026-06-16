import { Sun, Moon } from 'lucide-react';
import { useThemeStore } from '@/hooks/useThemeStore';

export const ThemeToggle = () => {
  const { theme, setTheme } = useThemeStore();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 hover:bg-black/10 dark:hover:bg-white/10 rounded-full transition-colors"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun size={20} className="text-gray-200" />
      ) : (
        <Moon size={20} className="text-[#0B0B0F]" />
      )}
    </button>
  );
};
