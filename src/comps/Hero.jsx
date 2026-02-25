import React from 'react';
import { ArrowRight, Award, Users, Calendar } from 'lucide-react';
import bgImage from '../assets/constructionsite.jpg';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex flex-col justify-center items-center text-center px-4 overflow-hidden">
      
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 max-w-4xl mt-20">
        <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight">
          Building Tomorrow's <br />
          <span className="text-[#FFB800]">Infrastructure</span>
        </h1>
        
        <p className="text-gray-200 text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
          With over 25 years of experience, we deliver exceptional construction 
          projects that stand the test of time. From residential to commercial, 
          we build with precision and care.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <button className="bg-[#FFB800] hover:bg-white text-black font-bold py-4 px-8 rounded-lg flex items-center gap-2 transition-all group">
            Start Your Project 
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="border-2 border-white/50 hover:border-white text-white font-bold py-4 px-8 rounded-lg transition-all backdrop-blur-sm">
            View Our Work
          </button>
        </div>
      </div>

      <div className="relative z-10 mt-20 w-full max-w-5xl border-t border-white/20 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
          
          <div className="flex items-center justify-center gap-4">
            <div className="bg-[#FFB800] p-3 rounded-full text-black">
              <Award size={24} />
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-gray-300 text-sm">Projects Completed</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <div className="bg-[#FFB800] p-3 rounded-full text-black">
              <Users size={24} />
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold">150+</div>
              <div className="text-gray-300 text-sm">Expert Team Members</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <div className="bg-[#FFB800] p-3 rounded-full text-black">
              <Calendar size={24} />
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold">25+</div>
              <div className="text-gray-300 text-sm">Years Experience</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;