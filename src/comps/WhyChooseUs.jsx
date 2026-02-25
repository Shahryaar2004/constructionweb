import React from 'react';
import { Award, TrendingUp, ShieldCheck, Clock, Shield } from 'lucide-react';

const WhyChooseUs = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-[#001D3D] mb-4">Why Choose BuildCorp</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
            Our commitment to excellence, innovation, and client satisfaction sets us apart in the construction industry.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 mb-16">
          
          <div className="lg:w-1/2 flex flex-col gap-4">
            
            <div className="border border-gray-100 rounded-2xl p-6 flex gap-5 shadow-sm">
              <div className="bg-[#FFB800] text-black w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                <Award size={20} />
              </div>
              <div>
                <h4 className="font-bold text-[#001D3D] text-lg mb-2">Industry Recognition</h4>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  Recipient of multiple industry awards including "Construction Company of the Year" and "Excellence in Safety" recognition from leading construction associations.
                </p>
                <div className="flex gap-2">
                  <span className="bg-[#FFB800] text-black text-[10px] font-bold px-2.5 py-1 rounded">2023 Excellence Award</span>
                  <span className="border border-gray-200 text-gray-600 text-[10px] font-bold px-2.5 py-1 rounded">Safety First Recognition</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-100 rounded-2xl p-6 flex gap-5 shadow-sm">
              <div className="bg-[#FFB800] text-black w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                <TrendingUp size={20} />
              </div>
              <div className="w-full">
                <h4 className="font-bold text-[#001D3D] text-lg mb-2">Proven Track Record</h4>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Over 500 successful projects completed with 98% client satisfaction rate. Our portfolio spans across residential, commercial, and industrial sectors.
                </p>
                <div className="flex justify-between items-center text-center pr-4">
                  <div>
                    <p className="text-[#FFB800] font-black text-xl">500+</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Projects</p>
                  </div>
                  <div>
                    <p className="text-[#FFB800] font-black text-xl">98%</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Satisfaction</p>
                  </div>
                  <div>
                    <p className="text-[#FFB800] font-black text-xl">25+</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Years</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-gray-100 rounded-2xl p-6 flex gap-5 shadow-sm">
              <div className="bg-[#FFB800] text-black w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="font-bold text-[#001D3D] text-lg mb-2">Safety & Quality Commitment</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Zero-accident workplace policy with comprehensive safety training programs. All projects undergo rigorous quality control processes to ensure exceptional results.
                </p>
              </div>
            </div>

          </div>

          <div className="lg:w-1/2 flex flex-col gap-4">
            <div className="rounded-2xl overflow-hidden h-72 w-full">
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800" 
                alt="Construction Site" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-4">
              <div className="flex-1 border border-gray-100 rounded-2xl p-6 flex flex-col items-center text-center shadow-sm">
                <Clock size={24} className="text-[#FFB800] mb-3" />
                <h5 className="font-bold text-[#001D3D] mb-1">On-Time</h5>
                <p className="text-xs text-gray-400">95% projects delivered on schedule</p>
              </div>
              <div className="flex-1 border border-gray-100 rounded-2xl p-6 flex flex-col items-center text-center shadow-sm">
                <Shield size={24} className="text-[#FFB800] mb-3" />
                <h5 className="font-bold text-[#001D3D] mb-1">Insured</h5>
                <p className="text-xs text-gray-400">$10M liability coverage</p>
              </div>
            </div>
          </div>

        </div>

        <div className="bg-[#FAFAFA] rounded-3xl p-10 md:p-12 border border-gray-100">
          <h3 className="text-xl font-black text-[#001D3D] text-center mb-10">Our Construction Process</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            <div className="flex flex-col items-center text-center relative">
              <div className="w-12 h-12 bg-[#FFB800] rounded-full flex items-center justify-center text-black font-black mb-4">
                1
              </div>
              <h5 className="font-bold text-[#001D3D] text-sm mb-2">Planning & Design</h5>
              <p className="text-xs text-gray-500 leading-relaxed px-2">
                Comprehensive project planning and architectural design phase
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#FFB800] rounded-full flex items-center justify-center text-black font-black mb-4">
                2
              </div>
              <h5 className="font-bold text-[#001D3D] text-sm mb-2">Permits & Approvals</h5>
              <p className="text-xs text-gray-500 leading-relaxed px-2">
                Handling all necessary permits and regulatory approvals
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#FFB800] rounded-full flex items-center justify-center text-black font-black mb-4">
                3
              </div>
              <h5 className="font-bold text-[#001D3D] text-sm mb-2">Construction</h5>
              <p className="text-xs text-gray-500 leading-relaxed px-2">
                Expert construction with regular quality control checkpoints
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#FFB800] rounded-full flex items-center justify-center text-black font-black mb-4">
                4
              </div>
              <h5 className="font-bold text-[#001D3D] text-sm mb-2">Delivery & Support</h5>
              <p className="text-xs text-gray-500 leading-relaxed px-2">
                Final inspection, handover, and ongoing maintenance support
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;