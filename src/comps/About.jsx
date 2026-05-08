import React from 'react';
import { CheckCircle2, Trophy, Users, ShieldCheck } from 'lucide-react';
import workerImg from '../assets/worker.jpg';

const About = () => {
  const features = [
    "Professional & Experienced Team",
    "High-Quality Materials Used",
    "On-Time Project Completion",
    "Safety First Implementation"
  ];

  return (
    <section className="py-24 px-6 md:px-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <div className="relative">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-b-8 border-[#FFB800]">
            <img 
              src={workerImg} 
              alt="Construction Worker" 
              className="w-full h-500px object-cover"
            />
          </div>

          <div className="absolute -bottom-10 -right-10 z-20 bg-[#001D3D] text-white p-8 rounded-2xl shadow-xl hidden md:block">
            <div className="flex items-center gap-4">
              <span className="text-[#FFB800] text-5xl font-black">17+</span>
              <div className="leading-tight">
                <p className="font-bold text-lg uppercase">Years of</p>
                <p className="text-gray-400">Experience</p>
              </div>
            </div>
          </div>

          <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#FFB800]/20 rounded-2xl z-0"></div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="space-y-4">
            <span className="text-[#FFB800] font-bold uppercase tracking-[0.3em] text-sm">
              About Our Company
            </span>
            <h2 className="text-[#001D3D] text-4xl md:text-5xl font-black leading-tight">
              We Provide the Best <br /> 
              <span className="text-gray-400 font-medium">Construction Services</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              We are a leader in the construction industry, known for our commitment to excellence, 
              innovation, and safety. Our team works tirelessly to ensure every blueprint is 
              turned into a masterpiece.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {features.map((item, index) => (
              <div key={index} className="flex items-center gap-3 group">
                <CheckCircle2 className="text-[#FFB800] group-hover:scale-110 transition-transform" size={24} />
                <span className="font-semibold text-gray-800">{item}</span>
              </div>
            ))}
          </div>

          <hr className="my-4 border-gray-100" />

          <div className="flex items-center gap-6">
            <a 
  href="#quote" 
  className="bg-[#001D3D] hover:bg-[#FFB800] hover:text-black text-white font-bold py-4 px-10 rounded-xl transition-all duration-300 inline-block text-center"
>
  Learn More
</a>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-[#FFB800]">
                <ShieldCheck size={28} />
              </div>
              <p className="text-sm font-bold text-[#001D3D]">Certified & Licensed<br/><span className="text-gray-400 font-normal underline cursor-pointer"></span></p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;