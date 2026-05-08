

import React from 'react';
import { TrendingUp, ShieldCheck } from 'lucide-react';

const WhyChooseUs = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-[#001D3D] mb-4">Why Choose Top N Fast</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
            Our commitment to excellence, innovation, and unwavering client satisfaction sets us apart.
          </p>
        </div>

        {/* Content Grid */}
        <div className="flex flex-col lg:flex-row gap-10 mb-20 items-stretch">
          
          {/* Left Side: Key Points */}
          <div className="lg:w-1/2 flex flex-col gap-6 justify-center">
            
            {/* Proven Track Record */}
            <div className="border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex gap-5 mb-6">
                <div className="bg-[#FFB800] text-black w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#001D3D] text-xl mb-2">Proven Track Record</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Delivering excellence across residential, commercial, and industrial sectors with industry-leading satisfaction.
                  </p>
                </div>
              </div>
              
              <div className="flex justify-between items-center bg-[#FAFAFA] p-4 rounded-2xl">
                <div className="text-center">
                  <p className="text-[#001D3D] font-black text-2xl">120+</p>
                  <p className="text-[10px] text-gray-500 font-bold uppercase mt-1">Projects</p>
                </div>
                <div className="w-px h-8 bg-gray-200"></div>
                <div className="text-center">
                  <p className="text-[#001D3D] font-black text-2xl">98%</p>
                  <p className="text-[10px] text-gray-500 font-bold uppercase mt-1">Satisfaction</p>
                </div>
                <div className="w-px h-8 bg-gray-200"></div>
                <div className="text-center">
                  <p className="text-[#001D3D] font-black text-2xl">17+</p>
                  <p className="text-[10px] text-gray-500 font-bold uppercase mt-1">Years</p>
                </div>
              </div>
            </div>

            {/* Safety & Quality */}
            <div className="border border-gray-100 rounded-3xl p-8 flex gap-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-[#FFB800] text-black w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="font-bold text-[#001D3D] text-xl mb-2">Safety & Quality</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Strict zero-accident protocols and rigorous quality control processes to ensure structural integrity and peace of mind.
                </p>
              </div>
            </div>

          </div>

          {/* Right Side: Image */}
          <div className="lg:w-1/2">
            <div className="rounded-3xl overflow-hidden h-full min-h-[400px] w-full shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1000" 
                alt="Construction Excellence" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

        </div>

        {/* Bottom Section: Construction Process */}
        <div className="bg-[#FAFAFA] rounded-3xl p-10 md:p-14 border border-gray-100">
          <h3 className="text-2xl font-black text-[#001D3D] text-center mb-12">Our Process</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#FFB800] rounded-2xl flex items-center justify-center text-black font-black text-xl mb-5 shadow-sm">
                1
              </div>
              <h5 className="font-bold text-[#001D3D] mb-2">Plan & Design</h5>
              <p className="text-xs text-gray-500 leading-relaxed px-2">Comprehensive planning and architectural modeling.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#FFB800] rounded-2xl flex items-center justify-center text-black font-black text-xl mb-5 shadow-sm">
                2
              </div>
              <h5 className="font-bold text-[#001D3D] mb-2">Permits</h5>
              <p className="text-xs text-gray-500 leading-relaxed px-2">Securing all regulatory approvals rapidly.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#FFB800] rounded-2xl flex items-center justify-center text-black font-black text-xl mb-5 shadow-sm">
                3
              </div>
              <h5 className="font-bold text-[#001D3D] mb-2">Construction</h5>
              <p className="text-xs text-gray-500 leading-relaxed px-2">Flawless execution with rigorous quality checks.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#FFB800] rounded-2xl flex items-center justify-center text-black font-black text-xl mb-5 shadow-sm">
                4
              </div>
              <h5 className="font-bold text-[#001D3D] mb-2">Delivery</h5>
              <p className="text-xs text-gray-500 leading-relaxed px-2">Final inspection, handover, and maintenance support.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;