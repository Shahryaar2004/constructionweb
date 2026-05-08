
import React, { useState, useEffect, useRef } from 'react';
import { 
  MapPin, Clock, DollarSign, Building, 
  Home, Factory, X, CheckCircle2, ChevronLeft, ChevronRight, ArrowRight 
} from 'lucide-react';

const ExperiencePortfolio = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const sliderRef = useRef(null);
  const animationRef = useRef(null);

  // Fetch live projects from the database
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('http://localhost:5000/projects');
        if (response.ok) {
          const data = await response.json();
          setProjects(data);
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
      }
    };

    fetchProjects();
  }, []);

  // CONTINUOUS INFINITE SCROLL LOGIC
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || isHovered || projects.length === 0) return;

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
  }, [isHovered, projects.length]);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return 'https://via.placeholder.com/800x400?text=No+Image';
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
      setSelectedProject(null);
    }
  };



  // Duplicate array 3 times for seamless infinite scroll
  const infiniteProjects = [...projects, ...projects, ...projects];

  return (
    <section className="py-24 px-6 bg-[#FAFAFA] relative overflow-hidden">
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div className="max-w-7xl mx-auto">
        
        {/* Header Section & Slider Controls */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black text-[#001D3D] mb-4 tracking-tight">Featured Projects</h2>
            <p className="text-gray-500 text-base leading-relaxed">
              Over two decades of building excellence across diverse sectors, delivering innovative solutions that exceed expectations.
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
            {projects.length === 0 && (
              <div className="w-full text-center py-20 text-gray-400 font-medium">Loading portfolio...</div>
            )}

            {infiniteProjects.map((project, index) => (
              <div 
                key={index} 
                onClick={() => setSelectedProject(project)}
                className="w-[320px] md:w-[350px] h-[450px] flex-shrink-0 bg-white rounded-[2rem] p-4 border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-500 group flex flex-col relative cursor-pointer transform hover:-translate-y-2"
              >
                {/* Image Container */}
                <div className="relative h-56 w-full rounded-2xl overflow-hidden mb-6 shadow-inner">
                  <img 
                    src={getImageUrl(project.image)} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" 
                  />
                  <div className="absolute inset-0 bg-[#001D3D]/10 group-hover:bg-transparent transition-colors duration-500"></div>
                  
                  {/* Floating Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    {project.type && (
                      <div className="bg-[#FFB800] text-black text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-md transform -translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                        {project.type}
                      </div>
                    )}
                    {project.year && (
                      <div className="bg-white text-black text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-md transform -translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out delay-75">
                        {project.year}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Content Base */}
                <div className="px-3 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-[#001D3D] mb-3 group-hover:text-[#FFB800] transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4 opacity-80 group-hover:opacity-100 transition-opacity duration-300 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center">
                    <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                      <MapPin size={12} /> {project.location || 'Various'}
                    </span>
                    <button className="flex items-center gap-1 text-[#001D3D] font-bold text-xs group-hover:text-[#FFB800] transition-colors duration-300 uppercase tracking-wider">
                      View Project 
                      <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

       

      </div>

      {/* MODAL / POP-UP SECTION */}
      {selectedProject && (
        <div 
          id="modal-backdrop"
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 bg-[#001D3D]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 transition-opacity duration-300"
        >
          <div className="bg-white rounded-3xl overflow-hidden w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in duration-300">
            
            {/* Modal Header/Image */}
            <div className="relative h-72 md:h-80 w-full shrink-0">
              <img 
                src={getImageUrl(selectedProject.image)} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001D3D] via-[#001D3D]/70 to-transparent"></div>
              
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-[#FFB800] text-white hover:text-black p-2.5 rounded-full backdrop-blur-md transition-all duration-300"
              >
                <X size={20} />
              </button>

              <div className="absolute bottom-8 left-8 right-8 text-white flex flex-col justify-end">
                <div className="flex gap-2 mb-3">
                   {selectedProject.type && (
                     <span className="bg-[#FFB800] text-black text-xs font-bold px-3 py-1 rounded-md">{selectedProject.type}</span>
                   )}
                   {selectedProject.year && (
                     <span className="bg-white/20 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-md">{selectedProject.year}</span>
                   )}
                </div>
                <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">{selectedProject.title}</h2>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-8 overflow-y-auto">
              
              {/* Metadata Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 bg-[#FAFAFA] p-6 rounded-2xl border border-gray-100">
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-400 font-bold uppercase mb-1 flex items-center gap-1"><MapPin size={12}/> Location</span>
                  <span className="text-sm font-semibold text-[#001D3D] truncate">{selectedProject.location || 'N/A'}</span>
                </div>
                <div className="flex flex-col border-l border-gray-200 pl-4">
                  <span className="text-[10px] text-gray-400 font-bold uppercase mb-1 flex items-center gap-1"><DollarSign size={12}/> Value</span>
                  <span className="text-sm font-semibold text-[#001D3D] truncate">{selectedProject.value || 'N/A'}</span>
                </div>
                <div className="flex flex-col md:border-l border-gray-200 md:pl-4">
                  <span className="text-[10px] text-gray-400 font-bold uppercase mb-1 flex items-center gap-1"><Clock size={12}/> Duration</span>
                  <span className="text-sm font-semibold text-[#001D3D] truncate">{selectedProject.duration || 'N/A'}</span>
                </div>
                <div className="flex flex-col border-l border-gray-200 pl-4">
                  <span className="text-[10px] text-gray-400 font-bold uppercase mb-1 flex items-center gap-1"><Building size={12}/> Client</span>
                  <span className="text-sm font-semibold text-[#001D3D] truncate">{selectedProject.client || 'N/A'}</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-10">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Project Details</h4>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {selectedProject.description}
                </p>
              </div>

              {/* Highlights */}
              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">Key Highlights</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedProject.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-start gap-3 bg-[#FAFAFA] p-4 rounded-2xl border border-gray-100">
                        <CheckCircle2 size={20} className="text-[#FFB800] shrink-0" />
                        <span className="text-sm text-[#001D3D] font-bold">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="mt-10 pt-6 border-t border-gray-100 text-right">
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="bg-gray-100 hover:bg-gray-200 text-[#001D3D] font-bold py-3 px-8 rounded-xl transition-colors"
                >
                  Close Portfolio
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

export default ExperiencePortfolio;