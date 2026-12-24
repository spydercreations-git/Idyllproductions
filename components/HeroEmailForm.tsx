import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/** Hero email bar: opens the Cal.com booking popup with the visitor's email already filled in. */
const HeroEmailForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;

    const cal = (window as any).Cal;
    // cal-modal-box is only registered once the real embed script has loaded
    if (cal?.ns?.['quick-meet'] && customElements.get('cal-modal-box')) {
      cal.ns['quick-meet']('modal', {
        calLink: 'harsh-pawar-2l7nmj/secret',
        config: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true', email: value },
      });
    } else {
      // Booking script blocked or still loading: carry the email to the contact form
      navigate('/contact', { state: { email: value } });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center w-full max-w-[480px] mx-auto mt-12 sm:mt-16 md:mt-20 p-1.5 rounded-[8px] bg-[#FFEDE5] border border-[#FFD9CA] focus-within:border-[#FF8156] transition-colors duration-200"
    >
      <input
        type="email"
        name="email"
        required
        autoComplete="email"
        aria-label="Work email"
        placeholder="What's your work email?"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 min-w-0 h-11 pl-3 sm:pl-4 pr-2 bg-transparent text-base text-slate-900 placeholder:text-[#8A6A5C] outline-none"
      />
      <button
        type="submit"
        className="shrink-0 h-11 px-4 sm:px-6 rounded-[6px] bg-[#FF8156] hover:bg-[#F06E42] text-white text-base font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8156]"
      >
        Get started
      </button>
    </form>
  );
};

export default HeroEmailForm;
