import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, MapPin, Clock, ArrowRight } from 'lucide-react';

export const Careers = () => {
  const jobs = [
    { title: 'Senior Data Scientist', dept: 'Analytics', location: 'Boston, MA', type: 'Full-time' },
    { title: 'Clinical Product Manager', dept: 'Product', location: 'Remote', type: 'Full-time' },
    { title: 'Healthcare Solutions Architect', dept: 'Technology', location: 'London, UK', type: 'Full-time' },
    { title: 'Patient Experience Specialist', dept: 'Clinical', location: 'Singapore', type: 'Full-time' },
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-32 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=2000" 
            alt="Team working" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8">Join the Mission</h1>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              We are looking for passionate innovators, clinical experts, and problem solvers to help us build a better health system.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Meaningful Impact', desc: 'Work on projects that directly improve the lives of millions of patients worldwide.' },
              { title: 'Innovation First', desc: 'Access cutting-edge technology and a culture that encourages bold experimentation.' },
              { title: 'Inclusive Culture', desc: 'A diverse and supportive environment where every voice is heard and valued.' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-4">
                <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center font-bold text-xl">0{idx + 1}</div>
                <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Open Positions</h2>
            <p className="text-slate-600">Find your next challenge at Nexus Health.</p>
          </div>

          <div className="space-y-4">
            {jobs.map((job, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group cursor-pointer"
              >
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-600 transition-colors">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                    <div className="flex items-center"><Briefcase className="w-4 h-4 mr-1" /> {job.dept}</div>
                    <div className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {job.location}</div>
                    <div className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {job.type}</div>
                  </div>
                </div>
                <button className="px-6 py-3 bg-slate-50 text-slate-900 rounded-full font-bold group-hover:bg-teal-600 group-hover:text-white transition-all flex items-center justify-center">
                  Apply Now <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
