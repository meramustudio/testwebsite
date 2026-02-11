import React from 'react';
import { ArrowRight, Zap, Image, Layers } from 'lucide-react';
import { WebToolItem } from '../types';

const tools: WebToolItem[] = [
  {
    id: 'img-gen',
    title: 'Auto-Poster Generator',
    category: 'Design Automation',
    description: 'Generate professional product posters instantly without complex prompting. Perfect for affiliates needing mass content.',
    image: 'https://picsum.photos/600/400?random=10'
  },
  {
    id: 'link-bio',
    title: 'Affiliate Dashboard',
    category: 'Productivity',
    description: 'Centralize your affiliate links and track basic performance metrics in one simple, unified interface.',
    image: 'https://picsum.photos/600/400?random=11'
  },
  {
    id: 'bg-remove',
    title: 'Bulk BG Remover',
    category: 'Image Processing',
    description: 'Clean up product photos in bulk. Remove backgrounds and add standard marketplace white backgrounds in seconds.',
    image: 'https://picsum.photos/600/400?random=12'
  }
];

export const Webtools: React.FC = () => {
  return (
    <section id="webtools" className="py-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-secondary font-bold tracking-wider uppercase text-sm mb-2 block">Our Products</span>
            <h2 className="text-4xl md:text-5xl font-bold">Featured <span className="gradient-text">Webtools</span></h2>
          </div>
          <button className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
            View All Tools <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {tools.map((tool) => (
            <div key={tool.id} className="group relative rounded-2xl overflow-hidden glass-panel border border-white/10">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={tool.image} 
                  alt={tool.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-80"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded text-xs font-bold bg-primary text-white">{tool.category}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{tool.title}</h3>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">{tool.description}</p>
                <button className="w-full py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors text-sm font-semibold flex items-center justify-center gap-2">
                  Try Tool <Zap size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-700 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
          <h3 className="text-2xl font-bold text-white mb-4">Need a custom tool?</h3>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">We can build bespoke web utilities tailored to your specific business workflows and data needs.</p>
          <a href="#contact" className="inline-block px-6 py-3 rounded-full bg-white text-gray-900 font-bold hover:bg-gray-100 transition-colors">
            Request Custom Build
          </a>
        </div>
      </div>
    </section>
  );
};