import React from 'react';
import { 
  Facebook, Twitter, Linkedin, Instagram, 
  MapPin, Phone, Mail, Clock, ArrowRight 
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0B1221] text-gray-300 pt-16 pb-8 px-6 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-[#FFB800] text-black font-black w-10 h-10 flex items-center justify-center rounded-md text-lg">
                BC
              </div>
              <div>
                <h3 className="text-white font-bold text-xl leading-tight">BuildCorp</h3>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest">Construction Excellence</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-8 pr-4">
              Building tomorrow's infrastructure with 25+ years of experience in residential, commercial, and industrial construction projects.
            </p>
            <div className="flex gap-5">
              <a href="#" className="text-gray-400 hover:text-[#FFB800] transition-colors"><Facebook size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-[#FFB800] transition-colors"><Twitter size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-[#FFB800] transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-[#FFB800] transition-colors"><Instagram size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fleet</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Clients</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Residential Construction</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Commercial Buildings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Industrial Projects</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Renovations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Project Management</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Design-Build</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Information</h4>
            <ul className="space-y-5 text-sm text-gray-400">
              <li className="flex gap-3 items-start">
                <MapPin size={18} className="text-[#FFB800] mt-0.5 shrink-0" />
                <span>123 Construction Avenue<br />BuildCity, BC 12345</span>
              </li>
              <li className="flex gap-3 items-start">
                <Phone size={18} className="text-[#FFB800] mt-0.5 shrink-0" />
                <span>+1 (555) 123-4567<br />+1 (555) 123-4568</span>
              </li>
              <li className="flex gap-3 items-start">
                <Mail size={18} className="text-[#FFB800] mt-0.5 shrink-0" />
                <span>info@buildcorp.com<br />projects@buildcorp.com</span>
              </li>
              <li className="flex gap-3 items-start">
                <Clock size={18} className="text-[#FFB800] mt-0.5 shrink-0" />
                <span>Mon - Fri: 7:00 AM - 6:00 PM<br />Sat: 8:00 AM - 4:00 PM<br />Sun: Emergency Only</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 mb-10"></div>

        <div className="flex flex-col items-center text-center mb-10">
          <h4 className="text-white font-bold text-xl mb-3">Stay Updated</h4>
          <p className="text-sm text-gray-400 mb-6 max-w-2xl">
            Subscribe to our newsletter for the latest construction industry insights, project updates, and company news.
          </p>
          <div className="flex flex-col sm:flex-row w-full max-w-md gap-2">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="grow bg-[#151F32] border border-gray-700 rounded-md py-3 px-4 text-sm text-white focus:outline-none focus:border-[#FFB800]"
            />
            <button className="bg-[#FFB800] hover:bg-yellow-500 text-black font-bold py-3 px-6 rounded-md transition-colors flex items-center justify-center gap-2 text-sm">
              Subscribe <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="border-t border-gray-800 mb-6"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© 2024 BuildCorp Construction Company. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies Policy</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;