import React from 'react';
import { ExternalLink, Plus } from 'lucide-react';
import sky1 from '../assets/skyscrap1.jpg';
import sky2 from '../assets/skyscrap2.jpg';

const ProjectDisplay = () => {
  return (
    <section className="py-24 px-6 md:px-16 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        
        <div className="lg:w-1/3 flex flex-col justify-center">
          <div className="w-16 h-1 bg-[#FFB800] mb-6"></div>
          <span className="text-[#FFB800] font-bold uppercase tracking-widest text-sm">
            Featured Projects
          </span>
          <h2 className="text-[#001D3D] text-4xl md:text-5xl font-black mt-4 mb-6 leading-tight">
            Redefining the <br /> Modern Skyline
          </h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Our commitment to quality and innovation allows us to tackle the most 
            ambitious architectural challenges. We don't just build structures; 
            we build landmarks.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-white p-2 shadow-md rounded-lg text-[#FFB800]">
                <Plus size={24} />
              </div>
              <div>
                <h4 className="font-bold text-[#001D3D]">Premium Design</h4>
                <p className="text-sm text-gray-500">Tailored architectural solutions for every client.</p>
              </div>
            </div>
            
            <button className="flex items-center gap-3 font-bold text-[#001D3D] hover:text-[#FFB800] transition-all group mt-4">
              Explore All Projects 
              <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="lg:w-2/3 relative h-500px md:h-600px">
          <div className="absolute right-0 top-0 w-[85%] h-[90%] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={sky1} 
              alt="Skyscraper Main" 
              className="w-full h-full object-cover grayscale-30% hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#001D3D]/40 to-transparent"></div>
          </div>

          <div className="absolute left-0 bottom-0 w-[45%] h-[60%] rounded-3xl overflow-hidden border-[12px] border-white shadow-2xl z-20">
            <img 
              src={sky2} 
              alt="Skyscraper Detail" 
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-[#FFB800] text-black font-bold text-xs py-1 px-3 rounded-full">
              NEW
            </div>
          </div>

          <div className="absolute -bottom-6 right-20 w-40 h-40 border-[16px] border-[#FFB800]/10 rounded-full -z-10"></div>
        </div>

      </div>
    </section>
  );
};

export default ProjectDisplay;