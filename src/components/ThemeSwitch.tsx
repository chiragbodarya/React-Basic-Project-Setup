import { useTheme } from '../contexts/ThemeContext';

const ThemeSwitch = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="bg-primary text-secondary border-2 border-primary px-4 py-2 rounded-lg hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="flex items-center space-x-2">
        <span className="text-lg">
          {theme === 'light' ? '🌞' : '🌛'}
        </span>
        <span className="font-medium">
          {theme === 'light' ? 'Light' : 'Dark'}
        </span>
      </div>
    </button>
  );
};

export default ThemeSwitch;
