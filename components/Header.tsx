import React, { useState } from 'react';
import { Cog } from 'lucide-react';
import { ThemeCustomizer } from './ThemeCustomizer';

const navLinks = [
  { name: 'Overview', href: '#overview' },
  { name: 'Banking', href: '#banking' },
  { name: 'Insurance', href: '#insurance' },
  { name: 'Finance Cos', href: '#finance-cos' },
  { name: 'Investments', href: '#investments' },
  { name: 'Stocks', href: '#stocks' },
];

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsMenuOpen(false);
  };
  
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-md transition-colors duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
          <a href="#" onClick={handleLogoClick} className="flex items-center">
            <img src="https://i.imgur.com/uN0T3B3.png" alt="Logo" className="h-10 w-auto mr-3" />
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 dark:text-white">
              <span className="hidden sm:inline">Qatar Islamic Finance</span>
            </h1>
          </a>
          <div className="flex items-center space-x-4">
            <nav className="hidden lg:flex items-center space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-gray-600 dark:text-gray-300 hover:text-brand-accent dark:hover:text-brand-accent font-medium transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <button onClick={() => setIsCustomizerOpen(true)} aria-label="Customize theme" className="hidden lg:block p-2 text-gray-600 dark:text-gray-300 hover:text-brand-accent dark:hover:text-brand-accent transition-colors duration-200">
                <Cog size={20} />
            </button>
            <div className="lg:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open menu" className="p-2">
              <svg className="w-6 h-6 text-gray-800 dark:text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-16 6h16"}></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <nav className="lg:hidden bg-white dark:bg-gray-800 px-4 pt-2 pb-4 space-y-2 border-t border-gray-200 dark:border-gray-700">
              {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="block py-2 px-4 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
             <button
                onClick={() => {
                    setIsCustomizerOpen(true);
                    setIsMenuOpen(false);
                }}
                className="w-full flex items-center py-2 px-4 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md font-medium transition-colors duration-200"
            >
                <Cog size={20} className="mr-3"/>
                <span>Customize Theme</span>
            </button>
          </nav>
        )}
      </header>
      <ThemeCustomizer isOpen={isCustomizerOpen} onClose={() => setIsCustomizerOpen(false)} />
    </>
  );
};