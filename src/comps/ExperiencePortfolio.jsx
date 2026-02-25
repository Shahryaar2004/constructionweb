import React from 'react';
import { 
  Users, Calendar, DollarSign, MapPin, 
  Clock, Building, ExternalLink, Home, Factory 
} from 'lucide-react';

const ExperiencePortfolio = () => {
  const statsData = [
    { icon: <Users size={20} />, value: "500+", label: "Total Projects" },
    { icon: <Calendar size={20} />, value: "25+", label: "Years of Experience" },
    { icon: <DollarSign size={20} />, value: "$500M+", label: "Project Value" },
    { icon: <MapPin size={20} />, value: "50+", label: "Cities Served" }
  ];

  const projectsData = [
    {
      type: "Commercial",
      year: "2023",
      title: "Skyline Business Center",
      desc: "A state-of-the-art 15-story office complex featuring sustainable design and smart building technology.",
      location: "Downtown Metro",
      value: "$ 12.5M",
      duration: "18 months",
      client: "Metro Development Corp",
      highlights: ["LEED Gold Certified", "Smart Building Systems", "Energy Efficient Design"],
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
    },
    {
      type: "Residential",
      year: "2022",
      title: "Riverside Residential Complex",
      desc: "Luxury residential complex with 120 units, featuring modern amenities and sustainable living spaces.",
      location: "Riverside District",
      value: "$ 8.2M",
      duration: "12 months",
      client: "Riverside Properties LLC",
      highlights: ["120 Residential Units", "Community Amenities", "Sustainable Materials"],
      img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800"
    },
    {
      type: "Industrial",
      year: "2023",
      title: "TechCorp Manufacturing Plant",
      desc: "Advanced manufacturing facility with automated systems and specialized equipment installations.",
      location: "Industrial Zone",
      value: "$ 15.6M",
      duration: "24 months",
      client: "TechCorp Industries",
      highlights: ["Automated Systems", "Clean Room Facilities", "Advanced HVAC"],
      img: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=800"
    },
    {
      type: "Renovation",
      year: "2022",
      title: "Heritage Mall Renovation",
      desc: "Complete renovation of a historic shopping mall, preserving architectural integrity while modernizing facilities.",
      location: "Heritage District",
      value: "$ 6.3M",
      duration: "10 months",
      client: "Heritage Development Group",
      highlights: ["Historic Preservation", "Modern Retail Spaces", "Accessibility Upgrades"],
      img: "https://images.unsplash.com/photo-1504307651254-35680f356f90?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const expertiseData = [
    {
      icon: <Home size={20} />,
      title: "Residential",
      desc: "Custom homes, apartments, and residential developments",
      value: "200+"
    },
    {
      icon: <Building size={20} />,
      title: "Commercial",
      desc: "Office buildings, retail spaces, and hospitality projects",
      value: "180+"
    },
    {
      icon: <Factory size={20} />,
      title: "Industrial",
      desc: "Manufacturing plants, warehouses, and specialized facilities",
      value: "120+"
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-[#001D3D] mb-4">Our Experience & Portfolio</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
            Over two decades of building excellence across diverse sectors, delivering innovative solutions that exceed expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {statsData.map((stat, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col items-center text-center shadow-sm">
              <div className="bg-[#FFB800] text-black w-12 h-12 rounded-full flex items-center justify-center mb-4">
                {stat.icon}
              </div>
              <h4 className="text-2xl font-black text-[#001D3D] mb-1">{stat.value}</h4>
              <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-black text-[#001D3D] text-center mb-10">Featured Projects</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {projectsData.map((project, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm flex flex-col">
              
              <div className="relative h-56 w-full">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-[#FFB800] text-black text-[10px] font-bold px-3 py-1 rounded">
                  {project.type}
                </div>
                <div className="absolute top-4 right-4 bg-white text-black text-[10px] font-bold px-3 py-1 rounded shadow-sm">
                  {project.year}
                </div>
              </div>

              <div className="p-8 flex flex-col grow">
                <h4 className="text-xl font-bold text-[#001D3D] mb-2">{project.title}</h4>
                <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                  {project.desc}
                </p>

                <div className="grid grid-cols-2 gap-y-3 mb-6">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin size={14} className="text-gray-400" /> {project.location}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <DollarSign size={14} className="text-gray-400" /> {project.value}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock size={14} className="text-gray-400" /> {project.duration}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Building size={14} className="text-gray-400" /> {project.client}
                  </div>
                </div>

                <div className="mb-8">
                  <p className="text-xs font-semibold text-[#001D3D] mb-3">Key Highlights:</p>
                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map((highlight, hIdx) => (
                      <span key={hIdx} className="border border-gray-200 text-gray-500 text-[10px] font-medium px-2 py-1 rounded">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="mt-auto w-full border border-gray-200 text-[#001D3D] text-xs font-bold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
                  View Project Details <ExternalLink size={14} />
                </button>
              </div>

            </div>
          ))}
        </div>

        <div className="bg-white border border-gray-100 rounded-3xl p-10 md:p-12 shadow-sm">
          <h3 className="text-2xl font-black text-[#001D3D] text-center mb-12">Industry Expertise</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {expertiseData.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center px-4">
                <div className="bg-[#FFB800] text-black w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h5 className="font-bold text-[#001D3D] text-base mb-2">{item.title}</h5>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">
                  {item.desc}
                </p>
                <div>
                  <p className="text-2xl font-black text-[#FFB800]">{item.value}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Projects Completed</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ExperiencePortfolio;