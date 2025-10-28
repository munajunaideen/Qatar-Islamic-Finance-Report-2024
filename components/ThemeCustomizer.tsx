import React from 'react';
import { X, Palette } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeCustomizerProps {
  isOpen: boolean;
  onClose: () => void;
}

const predefinedColors = [
  { name: 'Qatar Maroon', value: '#8a1538' },
  { name: 'Gold', value: '#c4a25d' },
  { name: 'Teal', value: '#14b8a6' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Green', value: '#22c55e' },
  { name: 'Yellow', value: '#f59e0b' },
  { name: 'Purple', value: '#a855f7' },
];


export const ThemeCustomizer: React.FC<ThemeCustomizerProps> = ({ isOpen, onClose }) => {
  const { accentColor, setAccentColor } = useTheme();
  
  const handleCustomColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAccentColor(e.target.value);
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white dark:bg-gray-800 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="theme-customizer-title"
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 id="theme-customizer-title" className="text-lg font-semibold text-gray-800 dark:text-white">Customize Theme</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600" aria-label="Close customizer">
            <X size={20} className="text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-3">Accent Color</h3>
            <div className="grid grid-cols-4 gap-3">
              {predefinedColors.map(color => (
                <button
                  key={color.name}
                  onClick={() => setAccentColor(color.value)}
                  className={`w-10 h-10 rounded-full border-2 transition-transform transform hover:scale-110 ${accentColor === color.value ? 'border-brand-accent ring-2 ring-offset-2 ring-brand-accent dark:ring-offset-gray-800' : 'border-transparent'}`}
                  style={{ backgroundColor: color.value }}
                  aria-label={`Set accent color to ${color.name}`}
                />
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-3">Custom Color</h3>
             <div className="relative">
                 <input
                    type="color"
                    value={accentColor}
                    onChange={handleCustomColorChange}
                    className="w-full h-12 p-1 border-gray-300 dark:border-gray-600 rounded-md cursor-pointer bg-white dark:bg-gray-700"
                    aria-label="Custom accent color picker"
                />
                <div className="absolute top-1/2 left-4 -translate-y-1/2 pointer-events-none">
                    <Palette size={20} className="text-gray-500 dark:text-gray-400" />
                </div>
             </div>
          </div>

        </div>
      </div>
    </>
  );
};