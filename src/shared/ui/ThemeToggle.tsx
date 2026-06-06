import { Sun, Moon, Monitor } from 'lucide-react';
import { useThemeStore } from '@/hooks/useThemeStore';
import { cn } from '@/shared/lib/utils';

export const ThemeToggle = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="flex items-center bg-black/5 dark:bg-white/5 p-1 rounded-full border border-black/5 dark:border-white/5">
      <ThemeButton
        active={theme === 'light'}
        onClick={() => setTheme('light')}
        icon={<Sun size={16} />}
        label="Light"
      />
      <ThemeButton
        active={theme === 'dark'}
        onClick={() => setTheme('dark')}
        icon={<Moon size={16} />}
        label="Dark"
      />
      <ThemeButton
        active={theme === 'system'}
        onClick={() => setTheme('system')}
        icon={<Monitor size={16} />}
        label="System"
      />
    </div>
  );
};

interface ThemeButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const ThemeButton = ({ active, onClick, icon, label }: ThemeButtonProps) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center justify-center p-1.5 rounded-full transition-all duration-300",
      active ? "bg-accent text-white shadow-lg scale-110" : "text-gray-500 hover:text-accent"
    )}
    title={label}
  >
    {icon}
  </button>
);
