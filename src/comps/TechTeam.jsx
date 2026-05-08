

import React, { useState, useEffect, useRef } from 'react';
import { HardHat, Wrench, Zap, Ruler, Shield, Thermometer, ChevronLeft, ChevronRight } from 'lucide-react';

const TechTeam = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [isHovered, setIsHovered] = useState(false);

  const sliderRef = useRef(null);
  const animationRef = useRef(null);

  // Fetch live team members from the database
  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await fetch('http://localhost:5000/team');
        if (response.ok) {
          const data = await response.json();
          setTeamMembers(data);
        }
      } catch (error) {
        console.error('Error fetching team:', error);
      }
    };

    fetchTeam();
  }, []);

  // CONTINUOUS INFINITE SCROLL LOGIC
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || isHovered || teamMembers.length === 0) return;

    const scrollSpeed = 0.8; // Slightly slower for reading text on cards

    const step = () => {
      if (slider) {
        slider.scrollLeft += scrollSpeed;
        if (slider.scrollLeft >= slider.scrollWidth / 3) {
          slider.scrollLeft = 0;
        }
      }
      animationRef.current = requestAnimationFrame(step);
    };

    animationRef.current = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationRef.current);
  }, [isHovered, teamMembers.length]);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return 'https://via.placeholder.com/150?text=No+Image';
    const cleanPath = imagePath.replace(/\\/g, '/');
    return `http://localhost:5000/${cleanPath}`;
  };

  const renderIcon = (type) => {
    switch(type) {
      case 'HardHat': return <HardHat size={20} />;
      case 'Ruler': return <Ruler size={20} />;
      case 'Wrench': return <Wrench size={20} />;
      case 'Zap': return <Zap size={20} />;
      case 'Shield': return <Shield size={20} />;
      case 'Thermometer': return <Thermometer size={20} />;
      default: return <HardHat size={20} />;
    }
  };

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 350; 
      const scrollTo = direction === 'left' ? sliderRef.current.scrollLeft - scrollAmount : sliderRef.current.scrollLeft + scrollAmount;
      sliderRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  // Duplicate array 3 times for seamless infinite scroll
  const infiniteTeam = [...teamMembers, ...teamMembers, ...teamMembers];

  return (
    <section className="py-24 px-6 bg-[#FAFAFA] relative overflow-hidden">
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div className="max-w-7xl mx-auto">
        
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black text-[#001D3D] mb-4 tracking-tight">Technical Excellence Team</h2>
            <p className="text-gray-500 text-base leading-relaxed">
              Our specialized technical professionals bring deep expertise and innovation to every aspect of the construction process.
            </p>
          </div>
          
         
        </div>

        {/* SLIDER WRAPPER (WITH FADE MASKS) */}
        <div 
          className="relative w-full"
          style={{
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 100px, black calc(100% - 100px), transparent)',
            maskImage: 'linear-gradient(to right, transparent, black 100px, black calc(100% - 100px), transparent)'
          }}
        >
          <div 
            ref={sliderRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="flex overflow-x-auto gap-6 pb-12 pt-4 hide-scrollbar"
          >
            {teamMembers.length === 0 && (
              <div className="w-full text-center py-20 text-gray-400 font-medium">Loading team members...</div>
            )}

            {infiniteTeam.map((m, index) => (
              <div 
                key={index} 
                // Professional Profile Card Design
                className="w-[320px] h-[480px] flex-shrink-0 bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col relative transform hover:-translate-y-2"
              >
                
                {/* Top Banner */}
                <div className="h-28 bg-[#001D3D] w-full relative">
                  {/* Faded Background Pattern (Optional subtle touch) */}
                  <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                  
                  {/* Icon in top right */}
                  <div className="absolute top-4 right-4 text-[#FFB800] opacity-70 group-hover:opacity-100 transition-opacity duration-300 group-hover:scale-110 transform">
                    {renderIcon(m.iconType)}
                  </div>
                </div>

                {/* Profile Image - Centered and Overlapping */}
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2">
                  <img 
                    src={getImageUrl(m.image)} 
                    alt={m.name} 
                    className="w-28 h-28 rounded-full border-4 border-white object-cover shadow-lg group-hover:border-[#FFB800] transition-colors duration-300" 
                  />
                </div>

                {/* Card Body content below the image */}
                <div className="pt-16 pb-6 px-6 flex flex-col flex-grow text-center">
                  <h4 className="font-black text-[#001D3D] text-xl leading-tight">{m.name}</h4>
                  <p className="text-[#FFB800] font-bold text-sm mb-5">{m.role}</p>

                  <div className="flex-grow flex flex-col justify-start text-left gap-4">
                    
                    {/* Experience & Specialization Banner */}
                    <div className="flex justify-between items-center bg-[#FAFAFA] border border-gray-100 p-3 rounded-2xl text-sm shadow-inner">
                      <div>
                        <span className="text-gray-400 text-[9px] uppercase font-bold tracking-wider block mb-0.5">Experience</span>
                        <span className="font-bold text-[#001D3D]">{m.experience}</span>
                      </div>
                      {m.specialization && (
                        <div className="text-right border-l border-gray-200 pl-4">
                          <span className="text-gray-400 text-[9px] uppercase font-bold tracking-wider block mb-0.5">Focus</span>
                          <span className="font-bold text-[#001D3D] truncate max-w-[100px] block">{m.specialization}</span>
                        </div>
                      )}
                    </div>

                    {/* Skills */}
                    {m.skills && m.skills.length > 0 && (
                      <div>
                        <span className="text-gray-400 text-[10px] uppercase font-bold tracking-widest block mb-2">Key Skills</span>
                        <div className="flex flex-wrap gap-1.5">
                          {m.skills.map((skill, si) => (
                            <span key={si} className="bg-[#FFB800]/10 text-[#001D3D] px-2.5 py-1 rounded-md text-[10px] font-bold border border-[#FFB800]/20">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Certifications */}
                    {m.certifications && m.certifications.length > 0 && (
                      <div className="mt-auto">
                        <span className="text-gray-400 text-[10px] uppercase font-bold tracking-widest block mb-2">Certifications</span>
                        <div className="flex flex-wrap gap-1.5">
                          {m.certifications.map((cert, ci) => (
                            <span key={ci} className="bg-gray-100 text-gray-500 px-2.5 py-1 rounded-md text-[10px] font-bold border border-gray-200">
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default TechTeam;