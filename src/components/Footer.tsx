import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                NEXUS<span className="text-teal-500">HEALTH</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Nexus Health Group is a leading healthcare innovation company dedicated to helping people live healthier lives and making the health system work better for everyone.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-teal-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="hover:text-teal-500 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-teal-500 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-teal-500 transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Company</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-teal-500 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-teal-500 transition-colors">Our Services</Link></li>
              <li><Link to="/insights" className="hover:text-teal-500 transition-colors">Insights & News</Link></li>
              <li><Link to="/careers" className="hover:text-teal-500 transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-teal-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6">Solutions</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/services/clinical" className="hover:text-teal-500 transition-colors">Clinical Solutions</Link></li>
              <li><Link to="/services/tech" className="hover:text-teal-500 transition-colors">Health Technology</Link></li>
              <li><Link to="/services/pharmacy" className="hover:text-teal-500 transition-colors">Pharmacy Care</Link></li>
              <li><Link to="/services/analytics" className="hover:text-teal-500 transition-colors">Data Analytics</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold mb-6">Get in Touch</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-teal-500 shrink-0" />
                <span>123 Innovation Way, Suite 500<br />Boston, MA 02110</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-teal-500 shrink-0" />
                <span>+1 (800) 555-0123</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-teal-500 shrink-0" />
                <span>contact@nexushealth.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 space-y-4 md:space-y-0">
          <p>© 2026 Nexus Health Group. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-teal-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-teal-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-teal-500 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
