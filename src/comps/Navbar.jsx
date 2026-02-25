import React from 'react';
import { Phone, Mail } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50 px-8 py-4 flex items-center justify-between">
      
      <div className="flex items-center gap-3">
        <div className="bg-[#FFB800] text-black font-bold w-12 h-12 flex items-center justify-center rounded-lg text-xl">
          BC
        </div>
        <div>
          <h1 className="text-[#001D3D] font-black text-xl leading-none">BuildCorp</h1>
          <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] mt-1">Construction Excellence</p>
        </div>
      </div>

      <ul className="hidden xl:flex items-center gap-8 font-semibold text-gray-800">
        {['Home', 'About', 'Services', 'Team', 'Fleet', 'Clients'].map((link) => (
          <li key={link}>
            <a 
              href={`#${link.toLowerCase()}`} 
              className="transition-colors duration-300 hover:text-[#FFB800] cursor-pointer"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-8">
        
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-700">
          <div className="flex items-center gap-2 hover:text-[#FFB800] transition-colors cursor-pointer">
            <Phone size={18} className="text-[#FFB800]" />
            <span>+1 (555) 123-4567</span>
          </div>

          <div className="h-6 w-1px bg-gray-300"></div>

          <div className="flex items-center gap-2 hover:text-[#FFB800] transition-colors cursor-pointer">
            <Mail size={18} className="text-[#FFB800]" />
            <span>info@buildcorp.com</span>
          </div>
        </div>
        
        <button className="bg-[#FFB800] hover:bg-black hover:text-white text-black font-bold py-3 px-8 rounded-lg transition-all duration-300 shadow-md">
          Get Quote
        </button>
      </div>
    </nav>
  );
};

export default Navbar;