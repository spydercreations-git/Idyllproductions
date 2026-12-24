import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Check, Sparkles, ArrowLeft, Instagram, Twitter, MessageCircle, MessageSquare } from 'lucide-react';
import { sendForm } from '../utils/sendForm';
import { BotTrap, SendError } from '../components/FormExtras';

const ContactPage: React.FC = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: (location.state as { email?: string } | null)?.email || '',
    projectType: 'Short-form content',
    message: (location.state as { message?: string } | null)?.message || ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const [website, setWebsite] = useState(''); // bot trap

  // Scroll to top on submit
  useEffect(() => {
    if (isSubmitted) {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [isSubmitted]);

  // Calendar on the page itself. It needs its own namespace: sharing "quick-meet" with the
  // popup makes a popup the visitor already closed open again here.
  useEffect(() => {
    // The calendar is on this page, so the floating "Book a call" button isn't needed
    document.body.classList.add('hide-cal-button');
    const cal = (window as any).Cal;
    if (cal) {
      cal("init", "contact-inline", { origin: "https://app.cal.com" });
      cal.ns["contact-inline"]("inline", {
        elementOrSelector: "#my-cal-inline-contact",
        config: { "layout": "month_view", "theme": "light", "useSlotsViewOnSmallScreen": "true" },
        calLink: "harsh-pawar-2l7nmj/secret",
      });
      cal.ns["contact-inline"]("ui", {
        "theme": "light",
        "cssVarsPerTheme": {
          "light": { "cal-brand": "#FF8156" },
          "dark": { "cal-brand": "#ffffff" }
        },
        "hideEventTypeDetails": false,
        "layout": "month_view"
      });
    }
    return () => document.body.classList.remove('hide-cal-button');
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setHasFailed(false);
    const sent = await sendForm('contact', { ...formData, website });
    setIsSubmitting(false);
    if (!sent) {
      setHasFailed(true);
      return;
    }
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white min-h-screen relative text-slate-800 flex items-center justify-center px-4 pt-32 pb-16" style={{ fontFamily: 'Figtree, sans-serif' }}>
        {/* Global dots pattern */}
        <div className="absolute top-0 left-0 right-0 h-[85vh] pointer-events-none" style={{
          zIndex: 1,
          backgroundImage: `radial-gradient(circle, rgba(0, 0, 0, 0.12) 1.2px, transparent 1.2px)`,
          backgroundSize: '24px 24px',
          maskImage: `linear-gradient(to bottom, black 0%, rgba(0, 0, 0, 0.8) 40%, rgba(0, 0, 0, 0.2) 75%, transparent 100%)`,
          WebkitMaskImage: `linear-gradient(to bottom, black 0%, rgba(0, 0, 0, 0.8) 40%, rgba(0, 0, 0, 0.2) 75%, transparent 100%)`
        }} />

        <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-2xl text-center relative z-10">
          <div className="w-16 h-16 bg-[#FF8156]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-[#FF8156] stroke-[3]" />
          </div>
          <h2 className="font-sf-pro text-3xl font-bold text-slate-900 mb-4">
            Thank You!
          </h2>
          <p className="font-inter text-slate-600 text-sm sm:text-base mb-6 leading-relaxed">
            We have received your information. Please check your email or preferred contact method where we will reach out to you very soon!
          </p>
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 mb-8 text-left text-xs space-y-2 text-slate-500">
            <div className="flex justify-between"><span className="font-semibold text-slate-700">Name:</span> <span>{formData.firstName} {formData.lastName}</span></div>
            <div className="flex justify-between"><span className="font-semibold text-slate-700">Email:</span> <span>{formData.email}</span></div>
            <div className="flex justify-between"><span className="font-semibold text-slate-700">Project Type:</span> <span>{formData.projectType}</span></div>
          </div>
          <Link 
            to="/" 
            className="inline-flex w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-all duration-200 shadow-md items-center justify-center text-sm"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen relative text-slate-800" style={{ fontFamily: 'Figtree, sans-serif' }}>
      {/* Global dots pattern */}
      <div className="absolute top-0 left-0 right-0 h-[85vh] pointer-events-none" style={{
        zIndex: 1,
        backgroundImage: `radial-gradient(circle, rgba(0, 0, 0, 0.12) 1.2px, transparent 1.2px)`,
        backgroundSize: '24px 24px',
        maskImage: `linear-gradient(to bottom, black 0%, rgba(0, 0, 0, 0.8) 40%, rgba(0, 0, 0, 0.2) 75%, transparent 100%)`,
        WebkitMaskImage: `linear-gradient(to bottom, black 0%, rgba(0, 0, 0, 0.8) 40%, rgba(0, 0, 0, 0.2) 75%, transparent 100%)`
      }} />

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-16 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="font-inter text-sm sm:text-base font-medium text-slate-500 mb-4">Get in touch</p>
          <h1 className="font-sf-pro text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-6">
            Contact <span className="bg-gradient-to-r from-[#FF8156] via-[#FF8C00] to-[#E8650A] text-transparent bg-clip-text">Idyll Productions</span>
          </h1>
          <p className="font-inter text-base sm:text-lg text-slate-500 leading-relaxed px-4">
            Ready to elevate your content? Drop us a message or schedule an onboarding strategy call directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Form Column */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xl flex flex-col justify-between h-full">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2 pb-2 border-b border-slate-100">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#FF8156] text-white text-sm font-bold">1</span>
                Send Us a Message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-slate-700 mb-1.5">
                      First Name <span className="text-[#FF8156]">*</span>
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[#FF8156] focus:ring-1 focus:ring-[#FF8156] focus:outline-none transition-all duration-200 text-sm"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Last Name <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[#FF8156] focus:ring-1 focus:ring-[#FF8156] focus:outline-none transition-all duration-200 text-sm"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Email Address <span className="text-[#FF8156]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[#FF8156] focus:ring-1 focus:ring-[#FF8156] focus:outline-none transition-all duration-200 text-sm"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="project" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Project Type
                  </label>
                  <select
                    id="project"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[#FF8156] focus:ring-1 focus:ring-[#FF8156] focus:outline-none transition-all duration-200 text-sm font-medium text-slate-800 bg-white"
                  >
                    <option>Short-form content</option>
                    <option>SaaS & Tech videos</option>
                    <option>Gaming content</option>
                    <option>YouTube long-form</option>
                    <option>UGC Campaign</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Tell Us About Your Project <span className="text-[#FF8156]">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[#FF8156] focus:ring-1 focus:ring-[#FF8156] focus:outline-none transition-all duration-200 text-sm resize-none"
                    placeholder="Describe your project, goals, editing style, and timeline..."
                  ></textarea>
                </div>

                <BotTrap value={website} onChange={setWebsite} />
                {hasFailed && <SendError email="contact@idyllproductions.com" />}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-all duration-200 shadow-md flex items-center justify-center gap-2 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Email and Social Platform Links */}
            <div className="pt-6 mt-8 border-t border-slate-100 flex flex-col gap-4 text-slate-500">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-bold text-slate-700">Direct Contact:</span>
                  <a href="mailto:harsh@idyllproductions.com" className="font-semibold text-slate-700 hover:text-[#FF8156] transition-colors">
                    harsh@idyllproductions.com
                  </a>
                  <span className="text-slate-300">•</span>
                  <a href="mailto:rohit@idyllproductions.com" className="font-semibold text-slate-700 hover:text-[#FF8156] transition-colors">
                    rohit@idyllproductions.com
                  </a>
                  <span className="text-slate-300">•</span>
                  <a href="mailto:sales@idyllproductions.com" className="font-semibold text-slate-700 hover:text-[#FF8156] transition-colors">
                    sales@idyllproductions.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <a href="https://www.instagram.com/idyll.productions/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-50 hover:bg-[#FF8156]/10 text-slate-400 hover:text-[#FF8156] transition-all flex items-center justify-center border border-slate-100 shadow-sm" title="Instagram">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://x.com/madebyidyll" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-50 hover:bg-[#FF8156]/10 text-slate-400 hover:text-[#FF8156] transition-all flex items-center justify-center border border-slate-100 shadow-sm" title="Twitter/X">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://discord.com/users/1466675809568817246" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-50 hover:bg-[#FF8156]/10 text-slate-400 hover:text-[#FF8156] transition-all flex items-center justify-center border border-slate-100 shadow-sm" title="Discord">
                  <MessageSquare className="w-4 h-4" />
                </a>
                <a href="https://wa.me/919373032009?text=Hi%20Idyll%20Productions,%20I%20want%20to%20discuss%20a%20video%20project" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-50 hover:bg-[#FF8156]/10 text-slate-400 hover:text-[#FF8156] transition-all flex items-center justify-center border border-slate-100 shadow-sm" title="WhatsApp">
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Cal.com Booking Column */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xl flex flex-col justify-between h-full min-h-[600px]">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2 pb-2 border-b border-slate-100">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#FF8156] text-white text-sm font-bold">2</span>
                Book a Strategy Call
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mb-6 leading-relaxed">
                Prefer a direct conversation? Select a time that works for you to book a discovery session with our team.
              </p>
            </div>
            <div className="flex-grow w-full rounded-2xl overflow-hidden border border-slate-100 min-h-[450px]">
              <div style={{ width: "100%", height: "100%", overflow: "scroll" }} id="my-cal-inline-contact"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;