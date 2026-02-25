import React from 'react';
import { Phone, Mail, Linkedin } from 'lucide-react';

const Team = () => {
  const team = [
    {
      name: "John Mitchell",
      role: "Chief Executive Officer",
      exp: "25",
      desc: "Visionary leader with extensive experience in large-scale construction projects and business strategy.",
      phone: "+1 (555) 123-4667",
      email: "j.mitchell@buildcorp.com",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200",
    },
    {
      name: "Sarah Johnson",
      role: "Chief Technology Officer",
      exp: "20",
      desc: "Innovation expert focused on integrating sustainable tech and modern engineering into every build.",
      phone: "+1 (555) 123-4568",
      email: "s.johnson@buildcorp.com",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    },
    {
      name: "Michael Chen",
      role: "Chief Operating Officer",
      exp: "18",
      desc: "Operational strategist ensuring project efficiency, safety compliance, and seamless execution.",
      phone: "+1 (555) 123-4570",
      email: "m.chen@buildcorp.com",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200",
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {team.map((member, index) => (
          <div 
            key={index} 
            className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center"
          >
            <div className="relative mb-6">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-50">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="absolute bottom-0 right-0 bg-[#FFB800] w-10 h-10 rounded-full flex items-center justify-center text-black font-black text-sm border-4 border-white">
                {member.exp}
              </div>
            </div>

            <h4 className="text-xl font-black text-[#001D3D]">{member.name}</h4>
            <p className="text-[#FFB800] font-bold text-sm mb-4 uppercase tracking-tight">{member.role}</p>
            
            <p className="text-gray-500 text-sm leading-relaxed mb-6 px-2">
              {member.desc}
            </p>

            <div className="space-y-2 mb-6">
              <div className="flex items-center justify-center gap-2 text-gray-400 text-xs">
                <Mail size={14} className="text-[#FFB800]" /> 
                <span className="text-gray-600 font-medium">{member.email}</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-400 text-xs">
                <Phone size={14} className="text-[#FFB800]" /> 
                <span className="text-gray-600 font-medium">{member.phone}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 w-full flex justify-center">
              <Linkedin size={20} className="text-gray-300 hover:text-[#001D3D] cursor-pointer transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;