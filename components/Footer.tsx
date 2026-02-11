import React from 'react';
import { Rocket, Instagram, Linkedin, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-secondary text-white">
              <Rocket size={20} />
            </div>
            <span className="text-xl font-bold">MeramuStudio</span>
          </div>

          <div className="text-sm text-gray-500">
            © {new Date().getFullYear()} Meramu Studio. All rights reserved.
          </div>

          <div className="flex gap-4">
            <a href="#" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
              <Twitter size={20} />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};