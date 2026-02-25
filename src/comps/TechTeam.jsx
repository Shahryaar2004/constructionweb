import React from 'react';
import { HardHat, Wrench, Zap, Ruler, Shield, Thermometer } from 'lucide-react';

const TechTeam = () => {
  const members = [
    {
      name: "David Thompson",
      role: "Senior Project Manager",
      icon: <HardHat size={18} />,
      exp: "15+",
      skills: ["Project Planning", "Budgeting"],
      certs: ["PMP", "LEED AP"],
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      name: "Lisa Wong",
      role: "Sustainable Design",
      icon: <Ruler size={18} />,
      exp: "18+ years",
      special: "Sustainable Design",
      skills: ["Architectural Design", "Green Building"],
      certs: ["AIA", "LEED AP BD+C"],
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      name: "Robert Garcia",
      role: "Senior Civil Engineer",
      icon: <Wrench size={18} />,
      exp: "20+ years",
      special: "Structural Analysis",
      skills: ["Structural Analysis", "Quality Control"],
      certs: ["PE", "SE"],
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      name: "Amanda Foster",
      role: "Electrical Supervisor",
      icon: <Zap size={18} />,
      exp: "12+ years",
      skills: ["Power Systems", "Smart Building"],
      certs: ["Master Electrician", "NECA"],
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      name: "Carlos Mendez",
      role: "Safety Director",
      icon: <Shield size={18} />,
      exp: "15+ years",
      special: "Occupational Safety",
      skills: ["Safety Training", "OSHA Compliance"],
      certs: ["CSP", "OHST"],
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      name: "Jennifer Kim",
      role: "Material Testing",
      icon: <Thermometer size={18} />,
      exp: "10+ years",
      skills: ["Quality Assurance", "Testing Protocols"],
      certs: ["CQM", "ASQ CQT"],
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-[#001D3D] mb-4">Technical Excellence Team</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Our specialized technical professionals bring deep expertise and innovation to every aspect of the construction process.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((m, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative group hover:shadow-md transition-all">
              
              <div className="absolute top-6 right-6 bg-[#FFB800] p-2 rounded-lg text-black">
                {m.icon}
              </div>

              <div className="flex items-center gap-4 mb-6">
                <img src={m.img} alt={m.name} className="w-16 h-16 rounded-full object-cover border-2 border-gray-50" />
                <div>
                  <h4 className="font-bold text-[#001D3D] text-lg leading-tight">{m.name}</h4>
                  <p className="text-[#FFB800] text-sm font-semibold">{m.role}</p>
                </div>
              </div>

              {m.special && (
                <div className="mb-4">
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-2">Specialization</p>
                  <span className="inline-block px-3 py-1 rounded-full border border-[#FFB800] text-[#FFB800] text-xs font-bold">
                    {m.special}
                  </span>
                </div>
              )}

              <div className="mb-4">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-1">Experience</p>
                <p className="text-[#001D3D] font-bold text-sm">{m.exp}</p>
              </div>

              <div className="mb-4">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-2">Key Skills</p>
                <div className="flex flex-wrap gap-2">
                  {m.skills.map((skill, si) => (
                    <span key={si} className="bg-[#FFB800] text-black text-[10px] font-bold px-2 py-1 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-2">Certifications</p>
                <div className="flex flex-wrap gap-2">
                  {m.certs.map((cert, ci) => (
                    <span key={ci} className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-1 rounded">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechTeam;