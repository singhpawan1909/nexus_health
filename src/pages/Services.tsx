import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { cn } from '../lib/utils';
import * as LucideIcons from 'lucide-react';

const IconComponent = ({ name, className }: { name: string; className?: string }) => {
  const Icon = (LucideIcons as any)[name];
  return Icon ? <Icon className={className} /> : null;
};

export const Services = () => {
  return (
    <div className="pt-20">
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8">Our Solutions</h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              We provide a comprehensive suite of services designed to modernize healthcare delivery and improve patient outcomes across the continuum of care.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={cn(
                  "flex flex-col lg:flex-row gap-16 items-center",
                  idx % 2 !== 0 && "lg:flex-row-reverse"
                )}
              >
                <div className="flex-1 space-y-8">
                  <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center">
                    <IconComponent name={service.icon} className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900">{service.title}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {service.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                  <ul className="space-y-4">
                    {['Strategic Consulting', 'Implementation Support', 'Ongoing Optimization'].map((item) => (
                      <li key={item} className="flex items-center text-slate-700 font-medium">
                        <div className="w-2 h-2 bg-teal-500 rounded-full mr-3" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button className="px-8 py-4 bg-teal-600 text-white rounded-full font-bold hover:bg-teal-700 transition-all shadow-md">
                    Explore {service.title}
                  </button>
                </div>
                <div className="flex-1 w-full">
                  <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-slate-50">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
