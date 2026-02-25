import React from 'react';
import { Truck, CheckCircle, Calendar, Settings, Wrench, ShieldCheck } from 'lucide-react';

const Fleet = () => {
  const statsData = [
    { icon: <Truck size={20} />, value: "150+", label: "Total Equipment" },
    { icon: <CheckCircle size={20} />, value: "98%", label: "Fleet Availability" },
    { icon: <Calendar size={20} />, value: "3.2 yrs", label: "Average Age" },
    { icon: <Settings size={20} />, value: "99.8%", label: "Maintenance Rate" }
  ];

  const equipmentCategories = [
    {
      title: "Heavy Machinery",
      subtitle: "Advanced heavy equipment for large scale construction projects",
      items: [
        {
          name: "Caterpillar 320 Excavator",
          type: "Excavation",
          year: "2022",
          capacity: "20 tons",
          features: ["GPS Tracking", "Fuel Efficient", "Advanced Hydraulics"],
          img: "https://images.unsplash.com/photo-1579407141846-bc59374092b7?auto=format&fit=crop&q=80&w=400"
        },
        {
          name: "Liebherr Tower Crane",
          type: "Lifting",
          year: "2021",
          capacity: "50 tons",
          features: ["Remote Control", "Safety Systems", "High Precision"],
          img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400"
        }
      ]
    },
    {
      title: "Transportation",
      subtitle: "Fleet of vehicles for material transport and site logistics",
      items: [
        {
          name: "Volvo FH16 Dump Truck",
          type: "Transport",
          year: "2023",
          capacity: "40 tons",
          features: ["GPS Navigation", "Safety Monitoring", "Eco-Friendly Engine"],
          img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=400"
        },
        {
          name: "Mercedes Concrete Mixer",
          type: "Concrete",
          year: "2022",
          capacity: "12 m³",
          features: ["Automated Systems", "Quality Control", "Efficient Mixing"],
          img: "https://images.unsplash.com/photo-1530260626688-048279320445?auto=format&fit=crop&q=80&w=400"
        }
      ]
    },
    {
      title: "Specialized Equipment",
      subtitle: "Specialized tools and equipment for precise construction work",
      items: [
        {
          name: "Bobcat Skid Steer",
          type: "Multi-Purpose",
          year: "2023",
          capacity: "2 tons",
          features: ["Compact Design", "Versatile Attachments", "Easy Operation"],
          img: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=400"
        },
        {
          name: "Genie Scissor Lift",
          type: "Aerial Work",
          year: "2022",
          capacity: "1.5 tons",
          features: ["Electric Power", "Safety Rails", "Smooth Operation"],
          img: "https://images.unsplash.com/photo-1504307651254-35680f356f90?auto=format&fit=crop&q=80&w=400"
        }
      ]
    }
  ];

  const managementData = [
    {
      icon: <Wrench size={24} />,
      title: "Preventive Maintenance",
      desc: "Regular maintenance schedules ensure optimal performance and minimize downtime across our entire fleet."
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Quality Assurance",
      desc: "Every piece of equipment undergoes rigorous quality checks and safety inspections before deployment."
    },
    {
      icon: <Truck size={24} />,
      title: "Fleet Tracking",
      desc: "Advanced GPS tracking and telematics systems provide real-time monitoring and optimization of fleet operations."
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-[#001D3D] mb-4">Our Fleet & Equipment</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
            State of the art machinery and equipment fleet ensures efficient, safe, and high quality construction operations on every project.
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

        <div className="space-y-16 mb-20">
          {equipmentCategories.map((category, catIdx) => (
            <div key={catIdx}>
              <div className="text-center mb-8">
                <h3 className="text-2xl font-black text-[#001D3D] mb-2">{category.title}</h3>
                <p className="text-sm text-gray-500">{category.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {category.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm flex flex-col sm:flex-row h-auto sm:h-56">
                    
                    <div className="sm:w-2/5 relative h-48 sm:h-full">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                      <div className="absolute top-3 left-3 bg-[#10B981] text-white text-[10px] font-bold px-2.5 py-1 rounded">
                        Active
                      </div>
                    </div>

                    <div className="sm:w-3/5 p-6 flex flex-col justify-center">
                      <h4 className="text-lg font-bold text-[#001D3D] mb-4">{item.name}</h4>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Type:</span>
                          <span className="font-semibold text-[#001D3D]">{item.type}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Year:</span>
                          <span className="font-semibold text-[#001D3D]">{item.year}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Capacity:</span>
                          <span className="font-semibold text-[#001D3D]">{item.capacity}</span>
                        </div>
                      </div>

                      <div>
                        <p className="text-[10px] text-gray-400 mb-2">Key Features:</p>
                        <div className="flex flex-wrap gap-2">
                          {item.features.map((feature, fIdx) => (
                            <span key={fIdx} className="border border-gray-200 text-gray-500 text-[9px] font-semibold px-2 py-1 rounded">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#FAFAFA] rounded-3xl p-10 border border-gray-100 shadow-sm">
          <h3 className="text-xl font-black text-[#001D3D] text-center mb-10">Fleet Management Excellence</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {managementData.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="bg-[#FFB800] text-black w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h5 className="font-bold text-[#001D3D] text-sm mb-3">{item.title}</h5>
                <p className="text-xs text-gray-500 leading-relaxed px-2">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Fleet;