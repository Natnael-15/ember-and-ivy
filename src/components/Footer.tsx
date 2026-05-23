import React from 'react';
import { Shield, Sparkles, MapPin, Compass } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
}

export default function Footer({ setCurrentView }: FooterProps) {
  const links = [
    { id: 'home', label: 'THE EXPERIENCE' },
    { id: 'menu', label: 'THE SELECTIONS' },
    { id: 'reservations', label: 'RESERVATIONS' },
    { id: 'gallery', label: 'LIGHTBOX GALLERY' },
    { id: 'story', label: 'OUR CHARTER' },
    { id: 'contact', label: 'ACCESS' }
  ];

  const handleLinkClick = (id: string) => {
    setCurrentView(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-charcoal-light border-t border-white/5 py-16 md:py-20 relative overflow-hidden select-none">
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-gold/5 blur-[100px] pointer-events-none rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Logo Badge & Vision */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <h3 className="font-serif text-lg tracking-[0.25em] text-white font-bold uppercase">EMBER & IVY</h3>
            </div>
            <p className="font-sans text-[11px] text-ivory/50 leading-relaxed font-light uppercase tracking-wider max-w-sm">
              London's premiere raw-ember sanctuary. Devoted entirely to woodfire gastronomy, cellular fermentation, and biodynamic viticulture.
            </p>
            <p className="font-mono text-[9px] text-gold/60 tracking-widest uppercase">
              RECOGNIZED IN GUEST CONCIERGE NETWORK 2025
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-[10px] text-white font-bold tracking-[0.16em] uppercase">SYSTEM DIRECTORY</h4>
            <div id="footer-links-grid" className="grid grid-cols-2 gap-x-6 gap-y-2 max-w-xs">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left font-mono text-[10px] text-ivory/60 hover:text-gold transition-colors tracking-widest uppercase cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Environmental credentials & fine prints */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-[10px] text-white font-bold tracking-[0.16em] uppercase">ENVIRONMENT & SOURCING</h4>
            <p className="font-sans text-xs text-ivory/50 leading-relaxed font-light">
              We exclusively burn native fallen trees (oak, birch, orchard cherry) gathered under sustainable forest clearing agreements. For every log consumed, a native sapling is planted in partnership with TreeNation.
            </p>
            <div className="flex items-center gap-2.5 pt-2 font-mono text-[9.5px] text-gold">
              <Shield className="w-4 h-4 text-gold shrink-0" />
              <span className="tracking-widest uppercase font-semibold">100% SECURED GUEST DATABASE</span>
            </div>
          </div>

        </div>

        {/* Outer credit bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[10px] font-mono text-white/35 flex flex-col sm:flex-row sm:items-center gap-2">
            <span>© 2026 EMBER & IVY RESTAURANT LTD. ALL RIGHTS SECURED.</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="text-gold uppercase tracking-wider font-semibold">DEMO SHOWCASE SYSTEM</span>
          </div>

          <div className="flex items-center gap-6 text-[10px] font-mono text-white/35">
            <span className="hover:text-gold cursor-pointer transition-colors">PRIVACY CODE</span>
            <span className="hover:text-gold cursor-pointer transition-colors">TERMS OF PATRONAGE</span>
            <span className="hover:text-gold cursor-pointer transition-colors">SOMMELIER REGISTER</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
