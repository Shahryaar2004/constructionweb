

// import React, { useState, useEffect } from 'react';
// import { Home, Building2, Factory, Wrench, ArrowRight, Star, ClipboardCheck, Leaf } from 'lucide-react';

// const Services = () => {
//   const [services, setServices] = useState([]);

//   // Fetch data from your backend API
//   useEffect(() => {
//     const fetchServices = async () => {
//       try {
//         // Based on your server.js and router, the GET services route is at the root '/'
//         const response = await fetch('http://localhost:5000/'); 
//         if (response.ok) {
//           const data = await response.json();
//           setServices(data);
//         }
//       } catch (error) {
//         console.error('Error fetching services:', error);
//       }
//     };

//     fetchServices();
//   }, []);

//   // An array of icons to cycle through for the service cards
//   const icons = [
//     <Home size={18} />, 
//     <Building2 size={18} />, 
//     <Factory size={18} />, 
//     <Wrench size={18} />
//   ];

//   // Helper to ensure image paths cross-platform (Windows uses \ instead of / sometimes)
//   const getImageUrl = (imagePath) => {
//     if (!imagePath) return 'https://via.placeholder.com/600x400';
//     const cleanPath = imagePath.replace(/\\/g, '/');
//     return `http://localhost:5000/${cleanPath}`;
//   };

//   return (
//     <section className="py-20 px-6 bg-[#FAFAFA]">
//       <div className="max-w-6xl mx-auto">
        
//         <div className="text-center mb-16">
//           <h2 className="text-3xl md:text-4xl font-black text-[#001D3D] mb-4">Services We Offer</h2>
//           <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
//             From residential homes to large-scale commercial projects, we deliver comprehensive construction solutions tailored to your specific needs.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
//           {services.map((service, index) => (
//             <div key={service._id || index} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm flex flex-col group hover:shadow-md transition-shadow">
              
//               <div className="relative h-56 w-full">
//                 {/* Dynamically load the image from your Node.js uploads folder */}
//                 <img src={getImageUrl(service.image)} alt={service.title} className="w-full h-full object-cover" />
                
//                 {/* Cycles through the icons automatically */}
//                 <div className="absolute top-4 left-4 bg-white p-2.5 rounded-xl shadow-sm text-[#FFB800]">
//                   {icons[index % icons.length]}
//                 </div>
//               </div>

//               <div className="p-8 flex flex-col flex-grow">
//                 <h3 className="text-xl font-bold text-[#001D3D] mb-3">{service.title}</h3>
//                 <p className="text-gray-500 text-sm mb-6 leading-relaxed">
//                   {service.description}
//                 </p>

//                 {/* Only render "What's Included" if there are items */}
//                 {service.included && service.included.length > 0 && (
//                   <div className="mb-8">
//                     <h4 className="text-sm font-bold text-[#001D3D] mb-3">What's Included:</h4>
//                     <ul className="space-y-2">
//                       {service.included.map((item, i) => (
//                         <li key={i} className="flex items-start text-xs text-gray-500">
//                           <span className="w-1.5 h-1.5 bg-[#FFB800] rounded-sm mr-3 shrink-0 mt-1"></span>
//                           {item}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 )}

//                 <div className="mt-auto pt-6 flex justify-between items-end border-t border-gray-100">
//                   <div>
//                     <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Pricing</p>
//                     <p className="text-[#FFB800] font-bold text-sm">{service.price || 'Contact for quote'}</p>
//                   </div>
//                   <button className="bg-[#FFB800] text-black text-xs font-bold py-2.5 px-4 rounded-lg flex items-center gap-2 hover:bg-[#001D3D] hover:text-white transition-colors">
//                     Learn More <ArrowRight size={14} />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}

//           {/* Fallback if no services are in the database yet */}
//           {services.length === 0 && (
//             <div className="col-span-1 md:col-span-2 text-center py-12 text-gray-400">
//               <p>Loading services...</p>
//             </div>
//           )}
//         </div>

//         {/* This bottom section remains static as requested */}
//         <div className="pt-10">
//           <h3 className="text-2xl font-black text-[#001D3D] text-center mb-12">Additional Specialized Services</h3>
          
//           <div className="flex flex-col md:flex-row justify-center items-start gap-12 md:gap-24 text-center">
            
//             <div className="flex flex-col items-center max-w-[200px] mx-auto">
//               <div className="bg-[#FFB800] text-black w-14 h-14 rounded-full flex items-center justify-center mb-4 shadow-sm">
//                 <Star size={24} />
//               </div>
//               <h4 className="font-bold text-[#001D3D] text-sm mb-2">Project Management</h4>
//               <p className="text-gray-400 text-[11px] leading-relaxed">End-to-end project coordination and management services</p>
//             </div>

//             <div className="flex flex-col items-center max-w-[200px] mx-auto">
//               <div className="bg-[#F3F4F6] text-gray-400 w-14 h-14 rounded-full flex items-center justify-center mb-4 shadow-sm">
//                 <ClipboardCheck size={24} />
//               </div>
//               <h4 className="font-bold text-[#001D3D] text-sm mb-2">Design-Build</h4>
//               <p className="text-gray-400 text-[11px] leading-relaxed">Integrated design and construction services under one roof</p>
//             </div>

//             <div className="flex flex-col items-center max-w-[200px] mx-auto">
//               <div className="bg-[#FFB800] text-black w-14 h-14 rounded-full flex items-center justify-center mb-4 shadow-sm">
//                 <Leaf size={24} />
//               </div>
//               <h4 className="font-bold text-[#001D3D] text-sm mb-2">Green Building</h4>
//               <p className="text-gray-400 text-[11px] leading-relaxed">Sustainable construction practices and LEED certification</p>
//             </div>

//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Services;


import React, { useState, useEffect, useRef } from 'react';
import { Home, Building2, Factory, Wrench, ArrowRight, Star, ClipboardCheck, Leaf, X, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

const Services = () => {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const sliderRef = useRef(null);
  const animationRef = useRef(null);

  // Fetch data from your backend API
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('http://localhost:5000/'); 
        if (response.ok) {
          const data = await response.json();
          setServices(data);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
      }
    };

    fetchServices();
  }, []);

  // CONTINUOUS INFINITE SCROLL LOGIC
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || isHovered || services.length === 0) return;

    const scrollSpeed = 1;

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
  }, [isHovered, services.length]);

  const icons = [
    <Home size={24} />, 
    <Building2 size={24} />, 
    <Factory size={24} />, 
    <Wrench size={24} />
  ];

  const getImageUrl = (imagePath) => {
    if (!imagePath) return 'https://via.placeholder.com/600x400';
    const cleanPath = imagePath.replace(/\\/g, '/');
    return `http://localhost:5000/${cleanPath}`;
  };

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 400; 
      const scrollTo = direction === 'left' ? sliderRef.current.scrollLeft - scrollAmount : sliderRef.current.scrollLeft + scrollAmount;
      sliderRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target.id === 'modal-backdrop') {
      setSelectedService(null);
    }
  };

  const infiniteServices = [...services, ...services, ...services];

  return (
    <section className="py-24 px-6 bg-[#FAFAFA] relative overflow-hidden">
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black text-[#001D3D] mb-4 tracking-tight">Our Expertise</h2>
            <p className="text-gray-500 text-base leading-relaxed">
              Delivering comprehensive, high-quality construction solutions tailored to the unique demands of every sector.
            </p>
          </div>
          
         
        </div>

        {/* ==========================================
            SLIDER WRAPPER (WITH FADE MASKS)
            This applies the transparent gradient fade to the left and right edges!
            ========================================== */}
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
            {services.length === 0 && (
              <div className="w-full text-center py-20 text-gray-400 font-medium">Loading specialized services...</div>
            )}

            {infiniteServices.map((service, index) => (
              <div 
                key={index} 
                onClick={() => setSelectedService({ ...service, iconIndex: index })}
                className="w-[320px] md:w-[350px] h-[480px] flex-shrink-0 bg-white rounded-[2rem] p-4 border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-500 group flex flex-col relative cursor-pointer transform hover:-translate-y-2"
              >
                <div className="relative h-56 w-full rounded-2xl overflow-hidden mb-6 shadow-inner">
                  <img 
                    src={getImageUrl(service.image)} 
                    alt={service.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" 
                  />
                  <div className="absolute inset-0 bg-[#001D3D]/10 group-hover:bg-transparent transition-colors duration-500"></div>
                  
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md p-3 rounded-xl text-[#FFB800] shadow-md transform -translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    {icons[index % icons.length]}
                  </div>
                </div>

                <div className="px-3 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-[#001D3D] mb-3 group-hover:text-[#FFB800] transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-500 text-sm line-clamp-3 mb-6 opacity-80 group-hover:opacity-100 transition-opacity duration-300 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-gray-50">
                    <button className="flex items-center gap-2 text-[#001D3D] font-bold text-sm group-hover:text-[#FFB800] transition-colors duration-300 uppercase tracking-wider">
                      Explore Details 
                      <ArrowRight size={16} className="transform group-hover:translate-x-2 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* END SLIDER WRAPPER */}

        <div className="pt-16 mt-6 border-t border-gray-200/60">
          <h3 className="text-2xl font-black text-[#001D3D] text-center mb-12">Integrated Capabilities</h3>
          <div className="flex flex-col md:flex-row justify-center items-start gap-12 md:gap-24 text-center">
            
            <div className="flex flex-col items-center max-w-[200px] mx-auto group">
              <div className="bg-white border border-gray-100 text-[#FFB800] w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-sm group-hover:-translate-y-2 group-hover:shadow-md transition-all duration-300">
                <Star size={28} />
              </div>
              <h4 className="font-bold text-[#001D3D] text-sm mb-2">Project Management</h4>
              <p className="text-gray-400 text-xs leading-relaxed">End-to-end project coordination and seamless execution</p>
            </div>

            <div className="flex flex-col items-center max-w-[200px] mx-auto group">
              <div className="bg-white border border-gray-100 text-[#FFB800] w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-sm group-hover:-translate-y-2 group-hover:shadow-md transition-all duration-300">
                <ClipboardCheck size={28} />
              </div>
              <h4 className="font-bold text-[#001D3D] text-sm mb-2">Design-Build</h4>
              <p className="text-gray-400 text-xs leading-relaxed">Integrated architectural and construction services</p>
            </div>

            <div className="flex flex-col items-center max-w-[200px] mx-auto group">
              <div className="bg-white border border-gray-100 text-[#FFB800] w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-sm group-hover:-translate-y-2 group-hover:shadow-md transition-all duration-300">
                <Leaf size={28} />
              </div>
              <h4 className="font-bold text-[#001D3D] text-sm mb-2">Green Building</h4>
              <p className="text-gray-400 text-xs leading-relaxed">Sustainable practices and LEED certified frameworks</p>
            </div>

          </div>
        </div>

      </div>

      {selectedService && (
        <div 
          id="modal-backdrop"
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 bg-[#001D3D]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 transition-opacity duration-300"
        >
          <div className="bg-white rounded-3xl overflow-hidden w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in duration-300">
            
            <div className="relative h-72 w-full shrink-0">
              <img 
                src={getImageUrl(selectedService.image)} 
                alt={selectedService.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001D3D] via-[#001D3D]/60 to-transparent"></div>
              
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-[#FFB800] text-white hover:text-black p-2.5 rounded-full backdrop-blur-md transition-all duration-300"
              >
                <X size={20} />
              </button>

              <div className="absolute bottom-8 left-8 right-8 text-white flex items-end justify-between">
                <div>
                  <div className="bg-[#FFB800] text-black p-2.5 rounded-xl inline-block mb-4 shadow-lg">
                    {icons[selectedService.iconIndex % icons.length]}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black tracking-tight">{selectedService.title}</h2>
                </div>
              </div>
            </div>

            <div className="p-8 overflow-y-auto">
              <div className="mb-10">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Service Overview</h4>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {selectedService.description}
                </p>
              </div>

              {selectedService.included && selectedService.included.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">Core Capabilities</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedService.included.map((item, i) => (
                      <div key={i} className="flex items-start gap-3 bg-[#FAFAFA] p-4 rounded-2xl border border-gray-100">
                        <CheckCircle2 size={20} className="text-[#FFB800] shrink-0" />
                        <span className="text-sm text-[#001D3D] font-bold">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="mt-10 pt-6 border-t border-gray-100 text-right">
                <button 
                  onClick={() => setSelectedService(null)}
                  className="bg-gray-100 hover:bg-gray-200 text-[#001D3D] font-bold py-3 px-8 rounded-xl transition-colors"
                >
                  Close Details
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

export default Services;