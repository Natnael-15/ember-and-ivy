import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, Calendar, MapPin } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  showNotification?: boolean;
}

export default function Navbar({ currentView, setCurrentView, showNotification }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'EXPERIENCE' },
    { id: 'menu', label: 'MENU' },
    { id: 'gallery', label: 'GALLERY' },
    { id: 'story', label: 'STORY' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleLinkClick = (id: string) => {
    setCurrentView(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav 
      id="main-navbar"
      className={`fixed left-0 w-full z-50 transition-all duration-700 ${
        showNotification ? 'top-[37px]' : 'top-0'
      } ${
        scrolled 
          ? 'bg-charcoal/90 backdrop-blur-xl border-b border-white/5 py-4 shadow-2xl shadow-black/40' 
          : 'bg-gradient-to-b from-charcoal via-charcoal/40 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo Badge */}
        <div 
          id="nav-logo"
          onClick={() => handleLinkClick('home')}
          className="cursor-pointer group flex flex-col items-start"
        >
          <div className="text-xl md:text-2xl font-light italic tracking-[0.3em] md:tracking-[0.4em] text-gold group-hover:text-ivory transition-colors duration-500 font-serif">
            EMBER & IVY
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div id="desktop-links" className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="relative py-2 text-[10px] md:text-xs font-light tracking-[0.25em] text-ivory/70 hover:text-gold transition-all duration-300 cursor-pointer font-sans"
            >
              <span className={currentView === link.id ? 'text-gold font-bold' : ''}>
                {link.label}
              </span>
              {currentView === link.id && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[1px] bg-gold transition-all duration-500"></span>
              )}
            </button>
          ))}
        </div>

        {/* Extra Action controls */}
        <div id="nav-actions" className="flex items-center space-x-4">
          {/* Core Booking CTA (Stays Sticky) */}
          <button
            id="nav-booking-cta"
            onClick={() => handleLinkClick('reservations')}
            className="hidden sm:flex items-center space-x-2 bg-gold text-charcoal font-sans font-bold text-[11px] tracking-[0.2em] px-6 py-3.5 rounded-none hover:bg-ivory hover:text-charcoal transition-colors duration-300 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>RESERVATIONS</span>
          </button>

          {/* Mobile Menu Icon */}
          <button
            id="mobile-menu-trigger"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 lg:hidden text-ivory hover:text-gold transition-colors duration-300 cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div 
        id="mobile-drawer"
        className={`fixed left-0 w-full h-screen bg-charcoal/95 backdrop-blur-2xl transition-all duration-500 ease-in-out border-b border-white/5 ${
          isOpen 
            ? (showNotification 
                ? (scrolled ? 'top-[89px]' : 'top-[105px]') 
                : (scrolled ? 'top-[52px]' : 'top-[68px]'))
            : '-top-full opacity-0 pointer-events-none'
        } lg:hidden z-40`}
      >
        <div className="flex flex-col p-8 space-y-6 max-h-[85vh] overflow-y-auto">
          <div className="space-y-4">
            <p className="font-mono text-[10px] tracking-widest text-gold/50">MEMBER OF PRESTIGE DINING</p>
            <div className="w-full h-[1px] bg-white/5"></div>
          </div>

          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`py-3 text-left text-sm font-semibold tracking-[0.25em] border-b border-white/5 pb-2 transition-all duration-300 flex items-center justify-between ${
                  currentView === link.id ? 'text-gold pl-2 border-gold/30' : 'text-ivory/80'
                }`}
              >
                <span>{link.label}</span>
                {currentView === link.id && <span className="w-2 h-2 rounded-full bg-gold"></span>}
              </button>
            ))}
          </div>

          <div className="pt-4 flex flex-col space-y-4">
            <button
              onClick={() => handleLinkClick('reservations')}
              className="w-full flex items-center justify-center space-x-2 bg-gold text-charcoal font-semibold text-xs tracking-[0.15em] py-3.5"
            >
              <Calendar className="w-4 h-4" />
              <span>RESERVE NOW</span>
            </button>
            
            <div className="text-center space-y-2 pt-4">
              <span className="font-serif italic text-xs text-ivory/60">"A dining experience shaped by fire & season."</span>
              <p className="text-[11px] font-mono text-gold/60 flex items-center justify-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gold" /> London, Hearth District
              </p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
