// import React, { useState } from 'react';
// import { Send, User, Mail, Phone, Briefcase, DollarSign, CheckCircle2 } from 'lucide-react';

// // Add your backend URL here
// const API_BASE_URL = "http://localhost:5000";

// const QuoteSection = () => {
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isSuccess, setIsSuccess] = useState(false);
  
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     projectType: '',
//     budget: '',
//     message: ''
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
    
//     try {
//       // 1. Make the real API call to your backend
//       const response = await fetch(`${API_BASE_URL}/quotes`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(formData),
//       });

//       if (response.ok) {
//         // 2. Success! Show the checkmark screen
//         setIsSubmitting(false);
//         setIsSuccess(true);
        
//         // 3. Reset form after 4 seconds
//         setTimeout(() => {
//           setIsSuccess(false);
//           setFormData({ name: '', email: '', phone: '', projectType: '', budget: '', message: '' });
//         }, 4000);
//       } else {
//         // Handle server errors
//         const errorData = await response.json();
//         alert(`Error: ${errorData.message}`);
//         setIsSubmitting(false);
//       }
//     } catch (error) {
//       console.error("Failed to submit quote:", error);
//       alert("Something went wrong. Please try again later.");
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <section className="py-20 px-6 bg-[#FAFAFA]">
//       <div className="max-w-6xl mx-auto">
//         <div className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row border border-gray-100">
          
//           {/* LEFT SIDE - Info Panel */}
//           <div className="md:w-2/5 bg-[#001D3D] p-10 md:p-12 text-white flex flex-col justify-center relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
//             <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FFB800]/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4"></div>

//             <div className="relative z-10">
//               <h2 className="text-3xl md:text-4xl font-black mb-4 leading-tight">
//                 Ready to Start <br/>
//                 <span className="text-[#FFB800]">Your Project?</span>
//               </h2>
//               <p className="text-gray-400 text-sm leading-relaxed mb-8">
//                 Fill out the form with your project details, and our technical team will get back to you within 24 hours with a comprehensive estimate.
//               </p>

//               <div className="space-y-6">
//                 <div className="flex items-center gap-4">
//                   <div className="bg-white/10 p-3 rounded-xl text-[#FFB800]">
//                     <Phone size={20} />
//                   </div>
//                   <div>
//                     <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Direct Line</p>
//                     <p className="font-bold">+93 200 680 9672</p>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-4">
//                   <div className="bg-white/10 p-3 rounded-xl text-[#FFB800]">
//                     <Mail size={20} />
//                   </div>
//                   <div>
//                     <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Email Us</p>
//                     <p className="font-bold">topnfast72@gmail.com</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT SIDE - The Form */}
//           <div className="md:w-3/5 p-8 md:p-12">
//             {isSuccess ? (
//               <div className="h-full flex flex-col items-center justify-center text-center py-10 animate-in fade-in zoom-in duration-500">
//                 <div className="bg-[#FFB800]/20 text-[#FFB800] w-24 h-24 rounded-full flex items-center justify-center mb-6">
//                   <CheckCircle2 size={48} />
//                 </div>
//                 <h3 className="text-3xl font-black text-[#001D3D] mb-4">Request Sent!</h3>
//                 <p className="text-gray-500 max-w-sm">
//                   Thank you for reaching out. Our team has received your project details and will contact you shortly.
//                 </p>
//               </div>
//             ) : (
//               <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-500">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                   <div>
//                     <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Full Name *</label>
//                     <div className="relative">
//                       <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
//                       <input 
//                         type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" 
//                         className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none transition-all"
//                       />
//                     </div>
//                   </div>
//                   <div>
//                     <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Phone Number *</label>
//                     <div className="relative">
//                       <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
//                       <input 
//                         type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" 
//                         className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none transition-all"
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Email Address *</label>
//                   <div className="relative">
//                     <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input 
//                       type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@example.com" 
//                       className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none transition-all"
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                   <div>
//                     <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Project Type</label>
//                     <div className="relative">
//                       <Briefcase size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
//                       <select 
//                         name="projectType" required value={formData.projectType} onChange={handleChange}
//                         className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] outline-none appearance-none cursor-pointer"
//                       >
//                         <option value="" disabled>Select Service</option>
//                         <option value="residential">Residential</option>
//                         <option value="commercial">Commercial</option>
//                         <option value="interior">Interior Design</option>
//                       </select>
//                     </div>
//                   </div>
//                   <div>
//                     <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Budget</label>
//                     <div className="relative">
//                       <DollarSign size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
//                       <select 
//                         name="budget" required value={formData.budget} onChange={handleChange}
//                         className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] outline-none appearance-none cursor-pointer"
//                       >
//                         <option value="" disabled>Select Budget Range</option>
//                         <option value="under_50k">Under $50,000</option>
//                         <option value="50k_100k">$50,000 - $100,000</option>
//                         <option value="100k_500k">$100,000 - $500,000</option>
//                       </select>
//                     </div>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Project Details *</label>
//                   <textarea 
//                     name="message" required value={formData.message} onChange={handleChange} placeholder="Tell us about your requirements..." rows="4"
//                     className="w-full p-4 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none resize-none"
//                   ></textarea>
//                 </div>

//                 <button 
//                   type="submit" disabled={isSubmitting}
//                   className="w-full bg-[#FFB800] hover:bg-[#001D3D] hover:text-white text-black font-black py-4 rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2 mt-2 disabled:opacity-70 group"
//                 >
//                   {isSubmitting ? 'Sending...' : 'Submit Quote Request'}
//                   {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 transition-transform" />}
//                 </button>
//               </form>
//             )}
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default QuoteSection;
import React, { useState, useEffect } from 'react';
import { Send, User, Mail, Phone, Briefcase, DollarSign, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = "http://localhost:5000";

const QuoteSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    message: ''
  });

  // ==========================================
  // NEW: AUTO-FILL USER DATA ON LOAD
  // ==========================================
  useEffect(() => {
    const userDataString = localStorage.getItem("userData");
    if (userDataString) {
      const user = JSON.parse(userDataString);
      // Automatically set their email (and name!) from their Google account
      setFormData(prev => ({
        ...prev,
        email: user.email || '',
        name: user.name || ''
      }));
    }
  }, []);
  // ==========================================

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
   const userToken = localStorage.getItem("userToken");
if (!userToken) {
  alert("Please log in to submit a quote request so we can track your project!");
  navigate('/login');
  return; 
}

    setIsSubmitting(true);
    
    try {
      const userData = JSON.parse(localStorage.getItem("userData"));
      const finalPayload = {
        ...formData,
        userId: userData.sub // Attach the Google ID
      };

      const response = await fetch(`${API_BASE_URL}/quotes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(finalPayload), 
      });

      if (response.ok) {
        setIsSubmitting(false);
        setIsSuccess(true);
        
        setTimeout(() => {
          setIsSuccess(false);
          // Keep the email and name populated even after reset!
          setFormData({ 
            name: userData.name || '', 
            email: userData.email || '', 
            phone: '', 
            projectType: '', 
            budget: '', 
            message: '' 
          });
        }, 4000);
      } else {
        const errorData = await response.json();
        alert(`Error: ${errorData.message}`);
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("Failed to submit quote:", error);
      alert("Something went wrong. Please try again later.");
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 px-6 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row border border-gray-100">
          
          {/* LEFT SIDE - Info Panel (Unchanged) */}
          <div className="md:w-2/5 bg-[#001D3D] p-10 md:p-12 text-white flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FFB800]/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4"></div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-black mb-4 leading-tight">
                Ready to Start <br/>
                <span className="text-[#FFB800]">Your Project?</span>
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Fill out the form with your project details, and our technical team will get back to you within 24 hours with a comprehensive estimate.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-white/10 p-3 rounded-xl text-[#FFB800]">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Direct Line</p>
                    <p className="font-bold">+93 200 680 9672</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-white/10 p-3 rounded-xl text-[#FFB800]">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Email Us</p>
                    <p className="font-bold">topnfast72@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - The Form */}
          <div className="md:w-3/5 p-8 md:p-12">
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 animate-in fade-in zoom-in duration-500">
                <div className="bg-[#FFB800]/20 text-[#FFB800] w-24 h-24 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-3xl font-black text-[#001D3D] mb-4">Request Sent!</h3>
                <p className="text-gray-500 max-w-sm">
                  Thank you for reaching out. Our team has received your project details and will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Full Name *</label>
                    <div className="relative">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input 
                        type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" 
                        className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Phone Number *</label>
                    <div className="relative">
                      <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input 
                        type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" 
                        className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Email Address *</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@example.com" 
                      readOnly // NEW: Makes the field uneditable
                      // NEW: Changed background and cursor to show it's locked
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-100 border border-gray-200 rounded-xl text-sm text-gray-500 cursor-not-allowed outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Project Type</label>
                    <div className="relative">
                      <Briefcase size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <select 
                        name="projectType" required value={formData.projectType} onChange={handleChange}
                        className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] outline-none appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select Service</option>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="interior">Interior Design</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Budget</label>
                    <div className="relative">
                      <DollarSign size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <select 
                        name="budget" required value={formData.budget} onChange={handleChange}
                        className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] outline-none appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select Budget Range</option>
                        <option value="under_50k">Under $50,000</option>
                        <option value="50k_100k">$50,000 - $100,000</option>
                        <option value="100k_500k">$100,000 - $500,000</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Project Details *</label>
                  <textarea 
                    name="message" required value={formData.message} onChange={handleChange} placeholder="Tell us about your requirements..." rows="4"
                    className="w-full p-4 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" disabled={isSubmitting}
                  className="w-full bg-[#FFB800] hover:bg-[#001D3D] hover:text-white text-black font-black py-4 rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2 mt-2 disabled:opacity-70 group"
                >
                  {isSubmitting ? 'Sending...' : 'Submit Quote Request'}
                  {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 transition-transform" />}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default QuoteSection;