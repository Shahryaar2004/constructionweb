

import React from 'react';
import { 
  Facebook, Instagram, 
  MapPin, Phone, Mail, Clock, ArrowRight 
} from 'lucide-react';
// Ensure this path is correct based on your file structure
import logo from '../assets/topnfast.png'; 

const Footer = () => {
  return (
    <footer className="bg-[#0B1221] text-gray-300 pt-16 pb-8 px-6 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Company Info */}
          <div>
            {/* Alignment changed to items-start for better layout with larger logo */}
            <div className="flex items-start gap-4 mb-6">
              <img 
                src={logo} 
                alt="Top N Fast Logo" 
                // Removed bg-white, padding, rounded. Increased height to h-20 to match Navbar visual size.
          className="w-36 md:w-44 h-auto -my-8 object-contain drop-shadow-sm" 
              />
              <div className="mt-2"> {/* Added slight top margin to align text with logo top */}
                <h3 className="text-white font-bold text-xl leading-tight">Top N Fast</h3>
                <p className="text-[10px] text-[#FFB800] uppercase font-bold tracking-widest mt-1">Construction Excellence</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-8 pr-4">
              Building tomorrow's infrastructure with decades of experience in residential, commercial, and industrial construction projects.
            </p>
            <div className="flex gap-5">
              <a 
                href="https://web.facebook.com/profile.php?id=61586389610720" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-400 hover:text-[#FFB800] transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="https://www.instagram.com/topnfast/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-400 hover:text-[#FFB800] transition-colors"
                aria-label="Instagram Page"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 border-b border-gray-800 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#home" className="hover:text-[#FFB800] transition-colors flex items-center gap-2"><ArrowRight size={12}/> Home</a></li>
              <li><a href="#about" className="hover:text-[#FFB800] transition-colors flex items-center gap-2"><ArrowRight size={12}/> About Us</a></li>
              <li><a href="#services" className="hover:text-[#FFB800] transition-colors flex items-center gap-2"><ArrowRight size={12}/> Services</a></li>
              <li><a href="#team" className="hover:text-[#FFB800] transition-colors flex items-center gap-2"><ArrowRight size={12}/> Our Team</a></li>
              <li><a href="#fleet" className="hover:text-[#FFB800] transition-colors flex items-center gap-2"><ArrowRight size={12}/> Fleet</a></li>
              <li><a href="#contact" className="hover:text-[#FFB800] transition-colors flex items-center gap-2"><ArrowRight size={12}/> Contact</a></li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 border-b border-gray-800 pb-2 inline-block">Our Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#services" className="hover:text-[#FFB800] transition-colors">Residential Construction</a></li>
              <li><a href="#services" className="hover:text-[#FFB800] transition-colors">Commercial Buildings</a></li>
              <li><a href="#services" className="hover:text-[#FFB800] transition-colors">Industrial Projects</a></li>
              <li><a href="#services" className="hover:text-[#FFB800] transition-colors">Renovations</a></li>
              <li><a href="#services" className="hover:text-[#FFB800] transition-colors">Project Management</a></li>
              <li><a href="#services" className="hover:text-[#FFB800] transition-colors">Design-Build</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 border-b border-gray-800 pb-2 inline-block">Contact Information</h4>
            <ul className="space-y-5 text-sm text-gray-400">
              <li className="flex gap-3 items-start group">
                <MapPin size={18} className="text-[#FFB800] mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                <span>Innovista <br />Cholistan DHA Bahawalpur</span>
              </li>
              <li className="flex gap-3 items-start group">
                <Phone size={18} className="text-[#FFB800] mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                <span>+93 200 680 9672</span>
              </li>
              <li className="flex gap-3 items-start group">
                <Mail size={18} className="text-[#FFB800] mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                <a href="mailto:topnfast72@gmail.com" className="hover:text-white transition-colors">topnfast72@gmail.com</a>
              </li>
              <li className="flex gap-3 items-start group">
                <Clock size={18} className="text-[#FFB800] mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                <span>Mon - Sat: 8:00 AM - 6:00 PM<br />Sun: Closed</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-800 pt-10 pb-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 bg-[#151F32] p-8 rounded-2xl border border-gray-800">
            <div className="max-w-md text-center md:text-left">
              <h4 className="text-white font-bold text-xl mb-2">Stay Updated</h4>
              <p className="text-sm text-gray-400">
                Subscribe to our newsletter for the latest industry insights and Top N Fast project updates.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row w-full max-w-md gap-2">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="grow bg-[#0B1221] border border-gray-700 rounded-lg py-3 px-4 text-sm text-white focus:outline-none focus:border-[#FFB800] transition-colors"
              />
              <button className="bg-[#FFB800] hover:bg-yellow-500 text-black font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm whitespace-nowrap">
                Subscribe <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 pt-6">
          <p>© {new Date().getFullYear()} Top N Fast Construction. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;