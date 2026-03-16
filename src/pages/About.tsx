import React from 'react';
import { motion } from 'motion/react';
import { Target, Heart, Shield, Award } from 'lucide-react';

export const About = () => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 leading-tight">
                We are on a mission to <span className="text-teal-600">transform</span> healthcare.
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                Nexus Health Group was founded on the belief that healthcare should be simpler, more accessible, and more effective for everyone. We combine clinical expertise with technological innovation to solve the industry's toughest challenges.
              </p>
              <div className="flex items-center space-x-8">
                <div>
                  <div className="text-4xl font-bold text-slate-900">25+</div>
                  <div className="text-sm text-slate-500 font-medium">Years Experience</div>
                </div>
                <div className="w-px h-12 bg-slate-200" />
                <div>
                  <div className="text-4xl font-bold text-slate-900">10M+</div>
                  <div className="text-sm text-slate-500 font-medium">Lives Impacted</div>
                </div>
              </div>
            </motion.div>
            <div className="relative">
              <div className="aspect-square rounded-[4rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000" 
                  alt="Healthcare team" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-teal-600 p-8 rounded-[2rem] text-white shadow-xl hidden md:block max-w-xs">
                <p className="text-lg font-medium italic">"Our goal is to make the health system work better for everyone."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-teal-600 uppercase tracking-widest mb-3">Our Values</h2>
            <h3 className="text-4xl font-bold text-slate-900">The Principles That Guide Us</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Target, title: 'Integrity', desc: 'We do what is right, always, even when it is difficult.' },
              { icon: Heart, title: 'Compassion', desc: 'We care deeply about the people we serve and each other.' },
              { icon: Shield, title: 'Innovation', desc: 'We challenge the status quo to find better ways forward.' },
              { icon: Award, title: 'Excellence', desc: 'We strive for the highest quality in everything we do.' },
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-10 rounded-3xl border border-slate-100 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-teal-50 text-teal-600 rounded-2xl">
                  <value.icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
