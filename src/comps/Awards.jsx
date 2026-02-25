import React from 'react';
import { Award, ShieldCheck, Star, BookmarkCheck, BadgeCheck } from 'lucide-react';

const Awards = () => {
  // We'll use Lucide icons to represent the badges for now, 
  // but you can easily swap these for <img> tags.
  const badges = [
    { icon: <Award size={40} />, label: "Best Infrastructure 2025" },
    { icon: <ShieldCheck size={40} />, label: "ISO 9001 Certified" },
    { icon: <Star size={40} />, label: "Safety Excellence Award" },
    { icon: <BookmarkCheck size={40} />, label: "Green Building Council" },
    { icon: <BadgeCheck size={40} />, label: "Top Contractor Rating" },
  ];

  return (
    <section className="py-16 bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-10">
          <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-xs">
            Our Recognition & Certifications
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60">
          {badges.map((badge, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center gap-3 group cursor-pointer transition-all duration-300 hover:opacity-100 hover:scale-110"
            >
              <div className="text-gray-600 group-hover:text-[#FFB800] transition-colors">
                {badge.icon}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 group-hover:text-[#001D3D]">
                {badge.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Awards;