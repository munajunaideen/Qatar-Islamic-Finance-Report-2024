
import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-white dark:bg-gray-800 mt-16 py-8 border-t border-gray-200 dark:border-gray-700">
            <div className="container mx-auto px-4 text-center text-gray-500 dark:text-gray-400">
                <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-2 mb-2">
                    <span>Published By</span>
                    <img src="https://i.imgur.com/uN0T3B3.png" alt="Publisher Logo" className="h-12"/>
                </div>
                <p className="text-xs sm:text-sm">Data visualized from the "Islamic Finance Report in Qatar - 2024".</p>
                <p className="text-xs sm:text-sm">&copy; 2024 Interactive Report. All Rights Reserved.</p>
            </div>
        </footer>
    );
};