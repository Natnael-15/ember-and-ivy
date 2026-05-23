import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import MenuSection from './components/MenuSection';
import ReservationsSection from './components/ReservationsSection';
import GallerySection from './components/GallerySection';
import StorySection from './components/StorySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FireFeastSection from './components/FireFeastSection';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [showPreloader, setShowPreloader] = useState(true);
  const [preloaderFadeOut, setPreloaderFadeOut] = useState(false);
  const [showNotification, setShowNotification] = useState(true);

  // Dissolve preloader after brief cinematic pause
  useEffect(() => {
    // Start fading out/sliding up after 2200ms
    const fadeTimer = setTimeout(() => {
      setPreloaderFadeOut(true);
    }, 2200);

    // Unmount completely after transition completes (fade duration: 1000ms)
    const unmountTimer = setTimeout(() => {
      setShowPreloader(false);
    }, 3200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  // View renderer based on current selection
  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeSection setCurrentView={setCurrentView} />;
      case 'menu':
        return <MenuSection />;
      case 'reservations':
        return <ReservationsSection />;
      case 'fire-feast':
        return <FireFeastSection setCurrentView={setCurrentView} />;
      case 'gallery':
        return <GallerySection />;
      case 'story':
        return <StorySection />;
      case 'contact':
        return <ContactSection />;
      default:
        return <HomeSection setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="bg-charcoal text-ivory min-h-screen relative font-sans selection:bg-gold/30 selection:text-white">
      
      {/* 1. App Introduction Preloader overlay (Apple-luxury style) */}
      {showPreloader && (
        <div 
          className={`fixed inset-0 z-[9999] bg-[#0e0f0f] flex flex-col items-center justify-center transition-all duration-1000 ease-in-out ${
            preloaderFadeOut 
              ? 'opacity-0 -translate-y-full pointer-events-none' 
              : 'opacity-100 translate-y-0'
          }`}
        >
          <div className={`text-center space-y-4 transition-all duration-1000 ${preloaderFadeOut ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}>
            <div className="flex justify-center items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-gold animate-bounce"></span>
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.3em] text-ivory">
                EMBER & IVY
              </span>
            </div>
            <p className="font-mono text-[9px] tracking-[0.45em] text-gold/60 uppercase">
              HEARTH CHAMBER . ESTD 2026
            </p>
          </div>
        </div>
      )}

      {/* 2. Top Minimalist Notification Ribbon */}
      {showNotification && (
        <div id="top-notification-ribbon" className="bg-deepgreen text-ivory border-b border-gold/15 py-2 px-6 flex items-center justify-between text-center select-none fixed top-0 left-0 w-full z-[60] h-[37px] box-border">
          <div className="flex items-center justify-center gap-2 max-w-7xl mx-auto w-full">
            <Sparkles className="w-3.5 h-3.5 text-gold animate-spin" style={{ animationDuration: '4s' }} />
            <p className="font-mono text-[8px] sm:text-[10px] tracking-wider sm:tracking-widest text-ivory/90 uppercase font-medium flex items-center justify-center gap-1.5 whitespace-nowrap overflow-hidden">
              <span>
                <span className="hidden sm:inline">LIMITED SUNDAY </span>MIDSUMMER FIRE FEASTS OPEN —{' '}
              </span>
              <button 
                onClick={() => { setCurrentView('fire-feast'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-gold underline cursor-pointer font-bold hover:text-white transition-colors uppercase font-mono text-[8px] sm:text-[10px] tracking-wider sm:tracking-widest bg-transparent border-none p-0 inline-block focus:outline-none"
              >
                <span className="hidden sm:inline">SECURE A CARD SEAT</span>
                <span className="sm:hidden">SECURE SEAT</span>
              </button>
            </p>
            <Sparkles className="w-3.5 h-3.5 text-gold" />
          </div>
          <button 
            onClick={() => setShowNotification(false)}
            className="text-ivory/40 hover:text-gold text-xs font-mono font-medium"
            title="Dismiss notification"
          >
            [X]
          </button>
        </div>
      )}

      {/* 3. The Main Header Navigation Bar */}
      <Navbar 
        currentView={currentView}
        setCurrentView={setCurrentView}
        showNotification={showNotification}
      />

      {/* 4. Core Active View Wrapper with slide-in fade effects */}
      <main id="app-view-container" className={`transition-all duration-500 ${showNotification ? 'pt-[37px]' : 'pt-0'}`}>
        <div className="animate-fade-in">
          {renderView()}
        </div>
      </main>

      {/* 6. Elegant Corporate Footer */}
      <Footer setCurrentView={setCurrentView} />

    </div>
  );
}
