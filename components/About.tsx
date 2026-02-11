import React from 'react';
import { Code, Palette, Database } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
             <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-lg opacity-30"></div>
             <img 
              src="https://picsum.photos/600/600?random=1" 
              alt="Meramu Studio Workspace" 
              className="relative rounded-2xl shadow-2xl w-full object-cover aspect-square grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Where <span className="text-primary">Creativity</span> Meets <span className="text-secondary">Data</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full mb-8"></div>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              At Meramu Studio, we believe that the most powerful digital solutions come from the intersection of aesthetics and analytics. We aren't just a design agency, and we aren't just a tech shop. We are a hybrid studio dedicated to empowering modern businesses.
            </p>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              From UMKMs needing their first professional product catalog to established affiliates requiring automated image generation tools, we concoct ("Meramu") the perfect ingredients for your success.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <div className="p-3 rounded-xl bg-primary/10 w-fit text-primary">
                  <Code size={24} />
                </div>
                <h3 className="font-bold">Web Tools</h3>
                <p className="text-sm text-gray-500">Custom utilities for automation</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="p-3 rounded-xl bg-secondary/10 w-fit text-secondary">
                  <Database size={24} />
                </div>
                <h3 className="font-bold">Data Solutions</h3>
                <p className="text-sm text-gray-500">Processing & Visualization</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="p-3 rounded-xl bg-purple-500/10 w-fit text-purple-500">
                  <Palette size={24} />
                </div>
                <h3 className="font-bold">Creative</h3>
                <p className="text-sm text-gray-500">Design & Media Production</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};