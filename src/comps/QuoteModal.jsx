import React, { useState } from 'react';
import { 
  X, Send, User, Mail, Phone, 
  Briefcase, DollarSign, MapPin, CheckCircle2 
} from 'lucide-react';

const QuoteModal = ({ isOpen, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    message: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate an API call delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Auto-close after showing success message for 3 seconds
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        setFormData({ name: '', email: '', phone: '', projectType: '', budget: '', message: '' });
      }, 3000);
    }, 1500);
  };

  // Close modal when clicking on the dark background overlay
  const handleBackdropClick = (e) => {
    if (e.target.id === 'quote-backdrop') {
      onClose();
    }
  };

  return (
    <div 
      id="quote-backdrop"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[100] bg-[#001D3D]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300"
    >
      <div className="bg-white rounded-3xl overflow-hidden w-full max-w-5xl max-h-[95vh] flex flex-col md:flex-row shadow-2xl animate-in zoom-in-95 duration-300 relative">
        
        {/* Mobile Close Button (Visible only on small screens) */}
        <button 
          onClick={onClose}
          className="md:hidden absolute top-4 right-4 z-20 bg-white/20 backdrop-blur-md text-white p-2 rounded-full hover:bg-white hover:text-red-500 transition-colors"
        >
          <X size={20} />
        </button>

        {/* LEFT COLUMN: Brand & Info (Dark Blue) */}
        <div className="md:w-2/5 bg-[#001D3D] p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden shrink-0">
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FFB800]/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-black mb-4 leading-tight">
              Let's Build <br/>
              <span className="text-[#FFB800]">Something Great.</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-10">
              Fill out the form with your project details, and our technical team will get back to you within 24 hours with a comprehensive estimate.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-xl text-[#FFB800]">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Direct Line</p>
                  <p className="font-medium">+93 200 680 9672</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-xl text-[#FFB800]">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Email Us</p>
                  <p className="font-medium">topnfast72@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-12 pt-8 border-t border-white/10">
            <p className="text-xs text-gray-400">
              Trusted by 300+ clients across residential, commercial, and industrial sectors.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: The Form (White) */}
        <div className="md:w-3/5 p-8 md:p-12 overflow-y-auto relative">
          
          {/* Desktop Close Button */}
          <button 
            onClick={onClose}
            className="hidden md:flex absolute top-6 right-6 bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500 p-2.5 rounded-full transition-colors"
          >
            <X size={20} />
          </button>

          {isSuccess ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in fade-in slide-in-from-bottom-4">
              <div className="bg-[#FFB800]/20 text-[#FFB800] w-24 h-24 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-3xl font-black text-[#001D3D] mb-4">Request Sent!</h3>
              <p className="text-gray-500 max-w-sm">
                Thank you for reaching out. Our team has received your project details and will contact you shortly.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h3 className="text-2xl font-black text-[#001D3D] mb-2">Request a Quote</h3>
                <p className="text-sm text-gray-500">Please provide as much detail as possible for an accurate estimate.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name & Phone Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="relative">
                    <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Full Name *</label>
                    <div className="relative">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input 
                        type="text" name="name" required
                        value={formData.name} onChange={handleChange}
                        placeholder="John Doe" 
                        className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                  
                  <div className="relative">
                    <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Phone Number *</label>
                    <div className="relative">
                      <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input 
                        type="tel" name="phone" required
                        value={formData.phone} onChange={handleChange}
                        placeholder="+1 (555) 000-0000" 
                        className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div className="relative">
                  <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Email Address *</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="email" name="email" required
                      value={formData.email} onChange={handleChange}
                      placeholder="john@example.com" 
                      className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Project Type & Budget Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="relative">
                    <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Project Type</label>
                    <div className="relative">
                      <Briefcase size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <select 
                        name="projectType" required
                        value={formData.projectType} onChange={handleChange}
                        className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none transition-all appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select Service</option>
                        <option value="residential">Residential Construction</option>
                        <option value="commercial">Commercial Building</option>
                        <option value="industrial">Industrial/Factory</option>
                        <option value="interior">Interior Design</option>
                        <option value="renovation">Renovation & Remodeling</option>
                        <option value="machinery">Machinery Rental</option>
                      </select>
                    </div>
                  </div>

                  <div className="relative">
                    <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Estimated Budget</label>
                    <div className="relative">
                      <DollarSign size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <select 
                        name="budget" required
                        value={formData.budget} onChange={handleChange}
                        className="w-full pl-12 pr-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none transition-all appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select Budget Range</option>
                        <option value="under_50k">Under $50,000</option>
                        <option value="50k_100k">$50,000 - $100,000</option>
                        <option value="100k_500k">$100,000 - $500,000</option>
                        <option value="500k_1m">$500,000 - $1,000,000</option>
                        <option value="over_1m">$1,000,000+</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Message Textarea */}
                <div>
                  <label className="text-[11px] font-bold text-[#001D3D] uppercase tracking-wider block mb-2">Project Details *</label>
                  <textarea 
                    name="message" required
                    value={formData.message} onChange={handleChange}
                    placeholder="Tell us about your timeline, location, and specific requirements..." 
                    rows="4"
                    className="w-full p-4 bg-[#FAFAFA] border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-[#FFB800] focus:ring-2 focus:ring-[#FFB800]/20 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-[#FFB800] hover:bg-[#001D3D] hover:text-white text-black font-black py-4 rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? 'Sending Request...' : 'Submit Quote Request'}
                  {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 transition-transform" />}
                </button>

                <p className="text-center text-[10px] text-gray-400 mt-4">
                  By submitting this form, you agree to our privacy policy and terms of service.
                </p>
              </form>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default QuoteModal;