import React from 'react';
import { Wrench, Database, BarChart3, ShoppingBag, PenTool } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: 'webtools',
    title: 'Webtools Development',
    description: 'Custom web-based utilities designed to supercharge productivity for affiliates and small businesses. Includes automated image generators and poster creators.',
    icon: Wrench,
    features: ['Affiliate Tools', 'No-Prompt Design', 'Automation']
  },
  {
    id: 'data-viz',
    title: 'Data Visualization',
    description: 'Turn raw numbers into actionable insights. We build comprehensive dashboards using Looker Studio to help you monitor your business health at a glance.',
    icon: BarChart3,
    features: ['Looker Studio', 'KPI Dashboards', 'Visual Analytics']
  },
  {
    id: 'data-proc',
    title: 'Data Processing',
    description: 'Messy data is useless data. We clean, structure, and format your datasets so they are ready for analysis or system integration.',
    icon: Database,
    features: ['Data Cleaning', 'Structuring', 'Formatting']
  },
  {
    id: 'catalog',
    title: 'Marketplace Catalog',
    description: 'Professional product catalog design optimized for e-commerce platforms. We ensure your products look trustworthy and appealing to buyers.',
    icon: ShoppingBag,
    features: ['Product Layout', 'E-commerce Ready', 'Visual Hierarchy']
  },
  {
    id: 'creative',
    title: 'Creative Editing',
    description: 'High-quality editing services for your brand assets, including logo refinement, social media visuals, and short promotional videos.',
    icon: PenTool,
    features: ['Video Bumpers', 'Logo Editing', 'Social Media Assets']
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Comprehensive digital solutions tailored to elevate your business presence and operational efficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className={`group p-8 rounded-2xl glass-panel hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 ${index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <service.icon size={28} />
              </div>
              
              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.features?.map((feature) => (
                  <span key={feature} className="px-3 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-medium">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};