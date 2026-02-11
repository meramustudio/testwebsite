import React from 'react';
import { PortfolioItem } from '../types';

const works: PortfolioItem[] = [
  { id: '1', title: 'Fashion Catalog Q3', category: 'Catalog Creation', image: 'https://picsum.photos/600/600?random=20' },
  { id: '2', title: 'Tech StartUp Dashboard', category: 'Data Visualization', image: 'https://picsum.photos/600/600?random=21' },
  { id: '3', title: 'Coffee Shop Socials', category: 'Creative Editing', image: 'https://picsum.photos/600/600?random=22' },
  { id: '4', title: 'E-commerce Automation', category: 'Data Processing', image: 'https://picsum.photos/600/600?random=23' },
];

export const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold mb-4">Recent Work</h2>
          <p className="text-gray-600 dark:text-gray-400">A selection of projects where we delivered value through data and design.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {works.map((work) => (
            <div key={work.id} className="group relative rounded-xl overflow-hidden aspect-square cursor-pointer">
              <img 
                src={work.image} 
                alt={work.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-4">
                <span className="text-secondary text-sm font-bold uppercase tracking-wider mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{work.category}</span>
                <h3 className="text-white text-xl font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{work.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};