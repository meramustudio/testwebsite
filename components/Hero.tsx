import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase mb-6 animate-fade-in-up">
          <Sparkles size={12} />
          <span>Digital Creative & Data Solutions</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
          Crafting Digital <br/>
          <span className="gradient-text">Experiences & Insights</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
          Meramu Studio combines creative artistry with powerful data tools. We help businesses, affiliates, and UMKMs thrive in the digital ecosystem.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#webtools"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg shadow-lg hover:shadow-primary/50 transition-all transform hover:-translate-y-1 flex items-center gap-2"
          >
            Explore Webtools
            <ArrowRight size={20} />
          </a>
          <a 
            href="#contact"
            className="px-8 py-4 rounded-full border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all font-semibold text-lg"
          >
            Start a Project
          </a>
        </div>
      </div>
    </section>
  );
};