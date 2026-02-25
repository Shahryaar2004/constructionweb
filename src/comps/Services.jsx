import React from 'react';
import { Home, Building2, Factory, Wrench, ArrowRight, Star, ClipboardCheck, Leaf } from 'lucide-react';

const Services = () => {
  const servicesData = [
    {
      title: "Residential Construction",
      desc: "Custom homes, renovations, and residential developments built with precision and care.",
      icon: <Home size={18} />,
      included: [
        "Custom Home Building",
        "Home Renovations",
        "Kitchen & Bath Remodeling",
        "Additions & Extensions"
      ],
      priceLabel: "Starting from $150/sq ft",
      img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Commercial Construction",
      desc: "Office buildings, retail spaces, and commercial complexes designed for modern business needs.",
      icon: <Building2 size={18} />,
      included: [
        "Office Buildings",
        "Retail Spaces",
        "Hotels & Hospitality",
        "Educational Facilities"
      ],
      priceLabel: "Contact for quote",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Industrial Construction",
      desc: "Warehouses, manufacturing facilities, and industrial complexes built for efficiency and durability.",
      icon: <Factory size={18} />,
      included: [
        "Manufacturing Plants",
        "Warehouses",
        "Distribution Centers",
        "Processing Facilities"
      ],
      priceLabel: "Contact for quote",
      img: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Renovation & Maintenance",
      desc: "Complete renovation services and ongoing maintenance to keep your properties in peak condition.",
      icon: <Wrench size={18} />,
      included: [
        "Building Renovations",
        "Preventive Maintenance",
        "Emergency Repairs",
        "Facility Management"
      ],
      priceLabel: "Starting from $75/hour",
      img: "https://images.unsplash.com/photo-1504307651254-35680f356f90?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-[#001D3D] mb-4">Services We Offer</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
            From residential homes to large-scale commercial projects, we deliver comprehensive construction solutions tailored to your specific needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {servicesData.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm flex flex-col">
              
              <div className="relative h-56 w-full">
                <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-white p-2.5 rounded-xl shadow-sm text-[#FFB800]">
                  {service.icon}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-[#001D3D] mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  {service.desc}
                </p>

                <div className="mb-8">
                  <h4 className="text-sm font-bold text-[#001D3D] mb-3">What's Included:</h4>
                  <ul className="space-y-2">
                    {service.included.map((item, i) => (
                      <li key={i} className="flex items-center text-xs text-gray-500">
                        <span className="w-1.5 h-1.5 bg-[#FFB800] rounded-sm mr-3 shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6 flex justify-between items-end border-t border-gray-100">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Pricing</p>
                    <p className="text-[#FFB800] font-bold text-sm">{service.priceLabel}</p>
                  </div>
                  <button className="bg-[#FFB800] text-black text-xs font-bold py-2.5 px-4 rounded-lg flex items-center gap-2 hover:bg-yellow-500 transition-colors">
                    Learn More <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-10">
          <h3 className="text-2xl font-black text-[#001D3D] text-center mb-12">Additional Specialized Services</h3>
          
          <div className="flex flex-col md:flex-row justify-center items-start gap-12 md:gap-24 text-center">
            
            <div className="flex flex-col items-center max-w-[200px] mx-auto">
              <div className="bg-[#FFB800] text-black w-14 h-14 rounded-full flex items-center justify-center mb-4 shadow-sm">
                <Star size={24} />
              </div>
              <h4 className="font-bold text-[#001D3D] text-sm mb-2">Project Management</h4>
              <p className="text-gray-400 text-[11px] leading-relaxed">End-to-end project coordination and management services</p>
            </div>

            <div className="flex flex-col items-center max-w-[200px] mx-auto">
              <div className="bg-[#F3F4F6] text-gray-400 w-14 h-14 rounded-full flex items-center justify-center mb-4 shadow-sm">
                <ClipboardCheck size={24} />
              </div>
              <h4 className="font-bold text-[#001D3D] text-sm mb-2">Design-Build</h4>
              <p className="text-gray-400 text-[11px] leading-relaxed">Integrated design and construction services under one roof</p>
            </div>

            <div className="flex flex-col items-center max-w-[200px] mx-auto">
              <div className="bg-[#FFB800] text-black w-14 h-14 rounded-full flex items-center justify-center mb-4 shadow-sm">
                <Leaf size={24} />
              </div>
              <h4 className="font-bold text-[#001D3D] text-sm mb-2">Green Building</h4>
              <p className="text-gray-400 text-[11px] leading-relaxed">Sustainable construction practices and LEED certification</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;