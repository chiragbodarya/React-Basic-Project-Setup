import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeDemo: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className="bg-background min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-primary text-4xl font-bold mb-4 animate-fade-in">
            White, Black & Navy Blue Theme
          </h1>
          <p className="text-muted text-lg animate-slide-up">
            Current theme: <span className="font-semibold capitalize text-primary">{theme}</span> | 
            Color scheme: <span className="font-semibold text-accent">White, Black, Navy Blue</span>
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-surface border border-border p-6 rounded-xl shadow-theme animate-fade-in">
            <h3 className="text-primary text-xl font-semibold mb-3">Primary Card</h3>
            <p className="text-muted mb-4">
              Now you can use simple classes like <code className="text-accent">text-primary</code> and <code className="text-accent">bg-surface</code> with your <span className="text-accent font-semibold">Navy Blue</span> accent color!
            </p>
            <button className="bg-primary text-secondary px-4 py-2 rounded-lg hover:opacity-80">
              Primary Button
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-surface border border-border p-6 rounded-xl shadow-theme animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-primary text-xl font-semibold mb-3">Secondary Card</h3>
            <p className="text-muted mb-4">
              Colors automatically switch between light and dark themes with your <span className="text-accent font-semibold">Navy Blue</span> accent. No more <code className="text-accent">dark:</code> prefixes needed!
            </p>
            <button className="bg-secondary text-primary border border-border px-4 py-2 rounded-lg hover:opacity-80">
              Secondary Button
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-surface border border-border p-6 rounded-xl shadow-theme animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-primary text-xl font-semibold mb-3">Input Demo</h3>
            <p className="text-muted mb-4">
              Form elements also follow the theme system automatically.
            </p>
            <input 
              type="text" 
              placeholder="Type something..." 
              className="bg-surface border border-border text-primary w-full px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Color Palette Demo */}
        <div className="bg-surface border border-border p-6 rounded-xl shadow-theme animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <h3 className="text-primary text-xl font-semibold mb-4">Available Color Classes</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-lg bg-primary mb-2"></div>
              <p className="text-muted text-sm">bg-primary</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-lg bg-secondary mb-2"></div>
              <p className="text-muted text-sm">bg-secondary</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-lg bg-surface mb-2"></div>
              <p className="text-muted text-sm">bg-surface</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-lg bg-background mb-2"></div>
              <p className="text-muted text-sm">bg-background</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-lg bg-accent mb-2"></div>
              <p className="text-muted text-sm">bg-accent</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-lg bg-success mb-2"></div>
              <p className="text-muted text-sm">bg-success</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-lg bg-warning mb-2"></div>
              <p className="text-muted text-sm">bg-warning</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-lg bg-error mb-2"></div>
              <p className="text-muted text-sm">bg-error</p>
            </div>
          </div>
        </div>

        {/* Usage Examples */}
        <div className="bg-surface border border-border p-6 rounded-xl shadow-theme animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <h3 className="text-primary text-xl font-semibold mb-4">Usage Examples</h3>
          <div className="space-y-4">
            <div className="bg-background border border-border p-4 rounded-lg">
              <h4 className="text-primary font-semibold mb-2">Text Colors:</h4>
              <p className="text-primary">text-primary - Main text color</p>
              <p className="text-secondary">text-secondary - Secondary text color</p>
              <p className="text-muted">text-muted - Muted/subtle text color</p>
              <p className="text-accent">text-accent - Accent color for highlights</p>
            </div>
            <div className="bg-background border border-border p-4 rounded-lg">
              <h4 className="text-primary font-semibold mb-2">Background Colors:</h4>
              <p className="text-primary">bg-background - Main background</p>
              <p className="text-primary">bg-surface - Card/surface background</p>
              <p className="text-primary">bg-primary - Primary color background</p>
              <p className="text-primary">bg-secondary - Secondary color background</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeDemo;
