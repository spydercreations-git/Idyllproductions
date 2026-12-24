
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import GlassSurface from './GlassSurface';

const workCategories = [
  {
    title: 'UGC Video Ads',
    desc: 'Creator ads for TikTok and Meta',
    category: 'UGC',
    path: '/category/ugc',
  },
  {
    title: 'Short-Form Content',
    desc: 'Reels, Shorts and TikToks',
    category: 'Short-Form Content',
    path: '/category/short-form-content',
  },
  {
    title: 'Long-Form Video',
    desc: 'YouTube and storytelling edits',
    category: 'Long-Form',
    path: '/category/long-form',
  },
  {
    title: 'SaaS & Tech Videos',
    desc: 'Product demos and explainers',
    category: 'SaaS & Tech Videos',
    path: '/category/saas-tech-videos',
  },
  {
    title: 'Gaming Content',
    desc: 'Fast edits and stream highlights',
    category: 'Gaming Content',
    path: '/category/gaming-content',
  },
  {
    title: 'Rhythmic Montage',
    desc: 'Cinematic edits cut to the beat',
    category: 'Rhythmic Montage',
    path: '/category/rhythmic-montage',
  },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isWorkDropdownOpen, setIsWorkDropdownOpen] = useState(false);
  const dropdownTimerRef = useRef<NodeJS.Timeout | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname.replace(/\/+$/, '') || '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (dropdownTimerRef.current) {
        clearTimeout(dropdownTimerRef.current);
      }
    };
  }, []);

  const handleWorkMouseEnter = () => {
    if (dropdownTimerRef.current) {
      clearTimeout(dropdownTimerRef.current);
    }
    setIsWorkDropdownOpen(true);
  };

  const handleWorkMouseLeave = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setIsWorkDropdownOpen(false);
    }, 180);
  };

  const handleCategoryClick = (categoryName: string, categoryPath: string) => {
    setIsWorkDropdownOpen(false);
    if (location.pathname === '/') {
      const btn = document.querySelector(`button[data-category="${categoryName}"]`) as HTMLButtonElement | null;
      if (btn) {
        btn.click();
      }
      document.getElementById('our-work')?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    } else {
      navigate(categoryPath);
    }
  };

  const handleServicesClick = () => {
    setMobileMenuOpen(false);
    navigate('/services');
  };

  const handleHomeClick = () => {
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ 
        top: 0, 
        behavior: 'smooth' 
      });
    } else {
      navigate('/');
    }
  };

  const handleWorkClick = () => {
    setMobileMenuOpen(false);
    setIsWorkDropdownOpen(false);
    if (currentPath === '/work') {
      document.getElementById('our-work')?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    } else {
      navigate('/work');
    }
  };

  const handleContactClick = () => {
    setMobileMenuOpen(false);
    navigate('/contact');
  };

  const handleAboutClick = () => {
    setMobileMenuOpen(false);
    navigate('/about');
  };

  const isLinkActive = (linkPath: string) => {
    if (linkPath === '/work' && currentPath.startsWith('/category/')) return true;
    if (linkPath === '/formats' && currentPath.startsWith('/formats/')) return true;
    return currentPath === linkPath;
  };

  const navLinks: Array<{ name: string; path: string; onClick?: () => void }> = [
    { name: 'Home', path: '/', onClick: handleHomeClick },
    { name: 'Work', path: '/work', onClick: handleWorkClick },
    { name: 'Formats', path: '/formats' },
    { name: 'Services', path: '/services', onClick: handleServicesClick },
    { name: 'About', path: '/about', onClick: handleAboutClick },
    { name: 'Contact', path: '/contact', onClick: handleContactClick },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pt-0 md:pt-8 transition-all duration-500">
      <GlassSurface
        className={`transition-all duration-500 ease-out mx-auto px-4 md:px-8 max-md:!rounded-none max-md:!border-t-0 max-md:!border-x-0 max-md:!border-b max-md:!border-b-slate-200/50 max-md:w-full ${
          scrolled ? 'max-w-6xl' : 'max-w-7xl'
        }`}
        borderRadius={8}
        displace={0.6}
        distortionScale={-200}
        brightness={110}
        opacity={1}
        solid={scrolled}
      >
        <div className="flex justify-between items-center py-2 md:py-2">
          {/* Logo */}
          <button onClick={handleHomeClick} className="flex items-center group">
            <div className="relative h-9 md:h-12 flex items-center transition-all duration-500 ease-out opacity-90 group-hover:opacity-100">
              {/* Hidden image sets the exact natural width */}
              <img 
                src="/logo-black.png" 
                alt="Idyll Productions" 
                className="h-full w-auto opacity-0 pointer-events-none"
              />
              {/* Masked orange div provides the color */}
              <div 
                className="absolute inset-0 bg-[#FF8156]"
                style={{ 
                  WebkitMaskImage: 'url(/logo-black.png)',
                  WebkitMaskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'left center',
                  maskImage: 'url(/logo-black.png)',
                  maskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  maskPosition: 'left center',
                }}
              />
            </div>
          </button>
          
          <div className="hidden md:flex items-center gap-6 lg:gap-10">
            {navLinks.map((link) => {
              if (link.name === 'Work') {
                return (
                  <div
                    key={link.path}
                    className="relative flex items-center"
                    onMouseEnter={handleWorkMouseEnter}
                    onMouseLeave={handleWorkMouseLeave}
                  >
                    <button
                      onClick={handleWorkClick}
                      className="inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-300 nav-link-gradient group cursor-pointer"
                      style={
                        isLinkActive(link.path) || isWorkDropdownOpen
                          ? { color: '#FF8156' }
                          : { color: '#0f172a' }
                      }
                    >
                      <span>Work</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
                          isWorkDropdownOpen
                            ? 'rotate-180 text-[#FF8156]'
                            : 'text-slate-400 group-hover:text-slate-700'
                        }`}
                      />
                    </button>

                    {/* Invisible hover bridge to eliminate gap flickers */}
                    <div className="absolute top-full left-0 right-0 h-8 bg-transparent pointer-events-auto" />

                    {/* Buttery Smooth Dropdown Menu */}
                    <div
                      className={`absolute top-full left-1/2 -translate-x-[36%] pt-[30px] z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isWorkDropdownOpen
                          ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                          : 'opacity-0 -translate-y-2 pointer-events-none invisible'
                      }`}
                    >
                      <div className="w-[720px] rounded-[8px] border border-slate-200 bg-white overflow-hidden">
                        {/* Even grid; the 1px gaps show through as thin lines */}
                        <div className="grid grid-cols-3 gap-px bg-slate-100">
                          {workCategories.map((item) => {
                            const active = currentPath === item.path;
                            return (
                              <button
                                key={item.category}
                                type="button"
                                onClick={() => handleCategoryClick(item.category, item.path)}
                                className="text-left px-6 py-5 bg-white hover:bg-[#fffaf7] transition-colors duration-200 group/item cursor-pointer"
                              >
                                <span
                                  className={`block text-[15px] font-medium leading-snug transition-colors duration-200 group-hover/item:text-[#FF8156] ${
                                    active ? 'text-[#FF8156]' : 'text-slate-900'
                                  }`}
                                >
                                  {item.title}
                                </span>
                                <span className="block text-[13px] text-slate-500 leading-snug mt-1 whitespace-nowrap">
                                  {item.desc}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return link.onClick ? (
                <button
                  key={link.path}
                  onClick={link.onClick}
                  className="text-sm font-medium transition-all duration-300 nav-link-gradient"
                  style={
                    isLinkActive(link.path)
                    ? { color: '#FF8156' }
                    : { color: '#0f172a' }
                  }
                >
                  {link.name}
                </button>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm font-medium transition-all duration-300 nav-link-gradient"
                  style={
                    isLinkActive(link.path)
                    ? { color: '#FF8156' }
                    : { color: '#0f172a' }
                  }
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop Contact Button */}
          <button 
            onClick={handleContactClick}
            className="hidden md:block px-4 lg:px-5 py-1.5 lg:py-2 rounded text-sm font-medium text-white transition-all duration-300 hover:scale-105 transform shadow-sm hover:shadow"
            style={{ backgroundColor: '#FF8156' }}
          >
            Contact Us
          </button>

          {/* Mobile Hamburger Menu */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5"
          >
            <div className={`w-6 h-0.5 bg-slate-900 transition-all duration-300 ${
              mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`}></div>
            <div className={`w-6 h-0.5 bg-slate-900 transition-all duration-300 ${
              mobileMenuOpen ? 'opacity-0' : ''
            }`}></div>
            <div className={`w-6 h-0.5 bg-slate-900 transition-all duration-300 ${
              mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}></div>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 mt-0 mx-0 animate-fade-in bg-white shadow-xl border-b border-slate-200">
            <div className="py-4 px-6 space-y-4">
              {navLinks.map((link) => (
                link.onClick ? (
                  <button
                    key={link.path}
                    onClick={link.onClick}
                    className="block w-full text-left text-base font-medium transition-colors duration-300 py-2"
                    style={
                      isLinkActive(link.path)
                      ? { color: '#FF8156' }
                      : { color: '#0f172a' }
                    }
                  >
                    {link.name}
                  </button>
                ) : (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-base font-medium transition-colors duration-300 py-2"
                    style={
                      isLinkActive(link.path)
                      ? { color: '#FF8156' }
                      : { color: '#0f172a' }
                    }
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <button 
                onClick={handleContactClick}
                className="w-full mt-4 px-4 py-2 rounded text-base font-medium text-white transition-all duration-300"
                style={{ backgroundColor: '#FF8156' }}
              >
                Contact Us
              </button>
            </div>
          </div>
        )}
      </GlassSurface>
    </div>
  );
};

export default Navbar;
