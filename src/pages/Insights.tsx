import React from 'react';
import { motion } from 'motion/react';
import { INSIGHTS } from '../constants';
import { ArrowRight, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Insights = () => {
  return (
    <div className="pt-20">
      <section className="bg-white py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">Insights</h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Explore our latest research, industry trends, and perspectives on the future of healthcare.
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search articles..." 
                  className="pl-12 pr-6 py-3 bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 w-64"
                />
              </div>
              <button className="p-3 bg-slate-50 border border-slate-200 rounded-full hover:bg-slate-100">
                <Filter className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {INSIGHTS.map((insight, idx) => (
              <motion.article
                key={insight.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col h-full"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={insight.image} 
                    alt={insight.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">{insight.category}</span>
                    <span className="text-xs text-slate-400">{insight.date}</span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-teal-600 transition-colors">
                    {insight.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-grow">
                    {insight.excerpt}
                  </p>
                  <Link to={`/insights/${insight.id}`} className="text-slate-900 font-bold text-sm flex items-center group/link mt-auto">
                    Read Article <ArrowRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
