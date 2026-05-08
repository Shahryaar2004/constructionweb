// import React from 'react';
// import { 
//   Users, RefreshCcw, Star, ThumbsUp, 
//   Quote, Building2, Landmark, Home, Factory 
// } from 'lucide-react';

// const Clients = () => {
//   const statsData = [
//     { icon: <Users size={24} />, value: "300+", label: "Total Clients" },
//     { icon: <RefreshCcw size={24} />, value: "85%", label: "Repeat Clients" },
//     { icon: <Star size={24} />, value: "98%", label: "Client Satisfaction" },
//     { icon: <ThumbsUp size={24} />, value: "92%", label: "Referral Rate" }
//   ];

//   const testimonials = [
//     {
//       name: "Sarah Mitchell",
//       role: "CEO",
//       company: "Metro Development Corp",
//       quote: "BuildCorp exceeded our expectations on the Skyline Business Center project. Their attention to detail, commitment to deadlines, and professional approach made them an ideal partner for our development.",
//       project: "Skyline Business Center",
//       value: "$12.5M",
//       img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100&h=100"
//     },
//     {
//       name: "Michael Rodriguez",
//       role: "Project Director",
//       company: "TechCorp Industries",
//       quote: "The manufacturing plant construction was complex, but BuildCorp's technical expertise and project management skills ensured flawless execution. Highly recommended for industrial projects.",
//       project: "Manufacturing Plant",
//       value: "$15.8M",
//       img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100"
//     },
//     {
//       name: "Jennifer Chen",
//       role: "Development Manager",
//       company: "Riverside Properties LLC",
//       quote: "Working with BuildCorp on our residential complex was a pleasure. They delivered quality construction while maintaining excellent communication throughout the entire process.",
//       project: "Riverside Complex",
//       value: "$8.2M",
//       img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100&h=100"
//     }
//   ];

//   const logos = [
//     { name: "Metro", sub: "Metro Development" },
//     { name: "TechCorp", sub: "TechCorp Industries" },
//     { name: "Riverside", sub: "Riverside Properties" },
//     { name: "Heritage", sub: "Heritage Group" },
//     { name: "City", sub: "City Council" },
//     { name: "Green", sub: "Green Valley Corp" }
//   ];

//   const sectors = [
//     {
//       icon: <Building2 size={24} />,
//       title: "Corporate",
//       desc: "Fortune 500 companies and growing businesses"
//     },
//     {
//       icon: <Landmark size={24} />,
//       title: "Government",
//       desc: "Federal, state, and local government projects"
//     },
//     {
//       icon: <Home size={24} />,
//       title: "Real Estate",
//       desc: "Developers and property management companies"
//     },
//     {
//       icon: <Factory size={24} />,
//       title: "Industrial",
//       desc: "Manufacturing and logistics companies"
//     }
//   ];

//   return (
//     <section className="py-20 px-6 bg-white">
//       <div className="max-w-6xl mx-auto">
        
//         <div className="text-center mb-16">
//           <h2 className="text-3xl md:text-4xl font-black text-[#001D3D] mb-4">Our Valued Clients</h2>
//           <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
//             Building lasting relationships through exceptional service and quality results. Our clients are our greatest testament to excellence.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
//           {statsData.map((stat, idx) => (
//             <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-8 flex flex-col items-center text-center shadow-sm">
//               <div className="bg-[#FFB800] text-black w-12 h-12 rounded-full flex items-center justify-center mb-4">
//                 {stat.icon}
//               </div>
//               <h4 className="text-2xl font-black text-[#001D3D] mb-1">{stat.value}</h4>
//               <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
//             </div>
//           ))}
//         </div>

//         <div className="mb-20">
//           <h3 className="text-2xl font-black text-[#001D3D] text-center mb-10">What Our Clients Say</h3>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {testimonials.map((test, idx) => (
//               <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm flex flex-col">
//                 <div className="flex items-center gap-4 mb-4">
//                   <img src={test.img} alt={test.name} className="w-12 h-12 rounded-full object-cover grayscale" />
//                   <div>
//                     <h5 className="font-bold text-[#001D3D] text-sm">{test.name}</h5>
//                     <p className="text-[10px] text-gray-400 font-medium">{test.role}</p>
//                     <p className="text-[10px] text-gray-400 font-medium">{test.company}</p>
//                   </div>
//                 </div>

//                 <div className="flex gap-1 mb-4 text-[#FFB800]">
//                   {[1,2,3,4,5].map((star) => (
//                     <Star key={star} size={14} fill="currentColor" className="text-[#FFB800]" />
//                   ))}
//                 </div>

//                 <div className="relative mb-6 grow">
//                   <Quote size={32} className="absolute -top-2 -left-2 text-[#FFB800] opacity-20 rotate-180" />
//                   <p className="text-sm text-gray-500 italic leading-relaxed relative z-10 pl-4">
//                     "{test.quote}"
//                   </p>
//                 </div>

//                 <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-[10px] font-bold">
//                   <span className="text-gray-400">{test.project}</span>
//                   <span className="text-[#001D3D]">{test.value}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="mb-20">
//           <h3 className="text-2xl font-black text-[#001D3D] text-center mb-10">Trusted by Leading Organizations</h3>
//           <div className="flex flex-wrap justify-center gap-4 md:gap-6">
//             {logos.map((logo, idx) => (
//               <div key={idx} className="bg-[#F8F9FA] border border-gray-100 rounded-2xl w-32 h-24 flex flex-col items-center justify-center text-center shadow-sm px-2">
//                 <span className="font-black text-[#001D3D] text-sm">{logo.name}</span>
//                 <span className="text-[9px] text-gray-400 font-medium mt-1">{logo.sub}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="bg-[#FAFAFA] border border-gray-100 rounded-3xl p-10 shadow-sm">
//           <h3 className="text-xl font-black text-[#001D3D] text-center mb-10">Client Sectors We Serve</h3>
          
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//             {sectors.map((sector, idx) => (
//               <div key={idx} className="flex flex-col items-center text-center">
//                 <div className="bg-[#FFB800] text-black w-14 h-14 rounded-full flex items-center justify-center mb-4">
//                   {sector.icon}
//                 </div>
//                 <h5 className="font-bold text-[#001D3D] text-sm mb-2">{sector.title}</h5>
//                 <p className="text-xs text-gray-500 leading-relaxed px-2">
//                   {sector.desc}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Clients;


import React, { useState, useEffect } from 'react';
import { 
  Users, RefreshCcw, Star, ThumbsUp, 
  Quote, Building2, Landmark, Home, Factory 
} from 'lucide-react';

const API_BASE_URL = "http://localhost:5000";

const Clients = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/testimonials`);
        const data = await response.json();
        setTestimonials(data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
        setIsLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  const statsData = [
    { icon: <Users size={24} />, value: "300+", label: "Total Clients" },
    { icon: <RefreshCcw size={24} />, value: "85%", label: "Repeat Clients" },
    { icon: <Star size={24} />, value: "98%", label: "Client Satisfaction" },
    { icon: <ThumbsUp size={24} />, value: "92%", label: "Referral Rate" }
  ];

  return (
    <section className="py-20 px-6 bg-white overflow-hidden">
      {/* 1. INJECTED STYLE TAG FOR ANIMATION */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes infiniteScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infiniteScroll 40s linear infinite;
        }
        @media (max-width: 768px) {
          .animate-infinite-scroll {
            animation-duration: 25s;
          }
        }
      `}} />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-[#001D3D] mb-4">Our Valued Clients</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm">
            Building lasting relationships through exceptional service and quality results.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-20">
          {statsData.map((stat, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 flex flex-col items-center text-center shadow-sm">
              <div className="bg-[#FFB800] text-black w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-4">
                {stat.icon}
              </div>
              <h4 className="text-xl md:text-2xl font-black text-[#001D3D] mb-1">{stat.value}</h4>
              <p className="text-[10px] md:text-xs text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* --- DYNAMIC TESTIMONIALS WITH FADING EFFECT --- */}
        <div className="mb-20">
          <h3 className="text-2xl font-black text-[#001D3D] text-center mb-10">What Our Clients Say</h3>
          
          <div className="relative w-full overflow-hidden">
            {/* Left Fade Overlay */}
            <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
            
            {/* Right Fade Overlay */}
            <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />

            {/* Scrolling Track */}
            <div className="flex w-max animate-infinite-scroll group hover:[animation-play-state:paused] py-4">
              {/* Doubling the items for a seamless loop */}
              {[...testimonials, ...testimonials].map((test, idx) => (
                <div 
                  key={idx} 
                  className="w-[300px] md:w-[400px] bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm flex flex-col mx-4 flex-shrink-0 transition-colors hover:border-[#FFB800]"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={`${API_BASE_URL}/${test.image}`} 
                      alt={test.name} 
                      className="w-12 h-12 rounded-full object-cover grayscale" 
                      onError={(e) => e.target.src = "https://via.placeholder.com/100"}
                    />
                    <div>
                      <h5 className="font-bold text-[#001D3D] text-sm">{test.name}</h5>
                      <p className="text-[10px] text-gray-400 font-medium">{test.role}</p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4 text-[#FFB800]">
                    {[...Array(Number(test.rating) || 5)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>

                  <div className="relative mb-6 grow">
                    <Quote size={24} className="absolute -top-1 -left-2 text-[#FFB800] opacity-20 rotate-180" />
                    <p className="text-xs md:text-sm text-gray-500 italic leading-relaxed relative z-10 pl-4">
                      "{test.message}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-[10px] font-bold">
                    <span className="text-gray-400">Project Verified</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Rest of the component (Logos & Sectors) remains here... */}
      </div>
    </section>
  );
};

export default Clients;