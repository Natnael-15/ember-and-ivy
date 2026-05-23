import React, { useState, useEffect } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data';

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'space' | 'craft' | 'plates'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = GALLERY_PHOTOS.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  // Track the spot-previewed photo
  const [hoveredPhotoId, setHoveredPhotoId] = useState<string>(GALLERY_PHOTOS[0].id);

  // Sync hovered item with category filter updates
  useEffect(() => {
    if (filteredPhotos.length > 0) {
      if (!filteredPhotos.some(p => p.id === hoveredPhotoId)) {
        setHoveredPhotoId(filteredPhotos[0].id);
      }
    }
  }, [activeCategory, filteredPhotos, hoveredPhotoId]);

  // Find the active previewed photo
  const activePreviewPhoto = GALLERY_PHOTOS.find(p => p.id === hoveredPhotoId) || GALLERY_PHOTOS[0];

  const openLightbox = (photoId: string) => {
    const idx = GALLERY_PHOTOS.findIndex((ph) => ph.id === photoId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      const prevIdx = lightboxIndex === 0 ? GALLERY_PHOTOS.length - 1 : lightboxIndex - 1;
      setLightboxIndex(prevIdx);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      const nextIdx = lightboxIndex === GALLERY_PHOTOS.length - 1 ? 0 : lightboxIndex + 1;
      setLightboxIndex(nextIdx);
    }
  };

  return (
    <div id="gallery-page" className="w-full bg-charcoal min-h-screen pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title branding */}
        <div className="text-center max-w-3xl mx-auto mb-12 animate-fade-in">
          <span className="font-mono text-[10px] tracking-[0.4em] text-gold uppercase block mb-3">VISUAL NARRATIVES</span>
          <h1 className="font-serif text-4xl sm:text-6xl text-ivory tracking-tight mb-4">The Gallery of Embers</h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-4"></div>
          <p className="font-sans text-xs sm:text-sm font-light text-ivory/70 max-w-2xl mx-auto leading-relaxed uppercase tracking-widest leading-relaxed">
            A window into the dim sanctuary, raw fire hearths, and sub-millimeter plating precision.
          </p>
        </div>

        {/* Cinematic Dual-Column Spotlight Viewport */}
        <div id="gallery-spotlight" className="mb-12 border border-gold/15 bg-gradient-to-br from-charcoal-light to-charcoal p-1 rounded-none shadow-2xl relative overflow-hidden">
          {/* Subtle live tag */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 bg-[#0F0F0F] border border-gold/30 px-2.5 py-1 text-[8px] font-mono tracking-widest text-gold uppercase">
            <span className="w-1.5 h-1.5 bg-gold rounded-full animate-ping"></span>
            <span>Spotlight Lens (Hover cards below to preview)</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Visual Panel */}
            <div className="lg:col-span-7 relative aspect-[16/10] md:aspect-[16/8] lg:aspect-auto lg:h-[400px] bg-[#090A0A] overflow-hidden">
              <img
                key={activePreviewPhoto.id}
                src={activePreviewPhoto.url}
                alt={activePreviewPhoto.title}
                className="w-full h-full object-cover transition-all duration-1000 ease-out scale-[1.01] animate-[pulse_12s_ease-in-out_infinite]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent"></div>
              {/* Gold gradient haze */}
              <div className="absolute inset-0 bg-gold/5 pointer-events-none mix-blend-color-burn"></div>
            </div>

            {/* Stories Panel */}
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-charcoal-light">
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono text-gold tracking-[0.25em] uppercase bg-[#0f1010] border border-ivory/5 py-1 px-3">
                    {activePreviewPhoto.category}
                  </span>
                  <span className="text-[9px] font-mono text-ivory/30 tracking-[0.2em] uppercase">
                    ID: {activePreviewPhoto.id}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-serif text-2xl sm:text-3xl text-white font-light italic leading-tight">
                    {activePreviewPhoto.title}
                  </h2>
                  <div className="w-12 h-[1px] bg-gold/50"></div>
                </div>

                <p className="font-sans text-xs sm:text-sm text-ivory/70 leading-relaxed font-light min-h-[60px]">
                  {activePreviewPhoto.description}
                </p>
              </div>

              <div className="pt-6 border-t border-ivory/5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] text-ivory/30 uppercase">Glide cursor down to navigate selections</span>
                </div>
                <button
                  onClick={() => openLightbox(activePreviewPhoto.id)}
                  className="font-mono text-[9px] tracking-widest text-gold hover:text-white uppercase transition-colors underline cursor-pointer"
                >
                  Expedite Loupe [+]
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filter categories */}
        <div className="flex justify-center gap-4 mb-12 border-b border-ivory/5 pb-6">
          {[
            { id: 'all', label: 'ALL SELECTIONS' },
            { id: 'space', label: 'THE SANCTUARY' },
            { id: 'craft', label: 'THE FIRE HEARTH' },
            { id: 'plates', label: 'THE ART ON PORCELAIN' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`py-2 px-4 font-mono text-[10px] md:text-xs tracking-widest transition-all cursor-pointer border ${
                activeCategory === cat.id 
                  ? 'border-gold text-gold bg-gold/5 font-semibold' 
                  : 'border-transparent text-ivory/50 hover:text-ivory'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Bento Masonry Grid */}
        <div id="gallery-grid" className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {filteredPhotos.map((photo) => {
            const heightClass = photo.aspect === 'wide' ? 'aspect-[16/10]' : photo.aspect === 'tall' ? 'aspect-[3/4]' : 'aspect-square';
            const isActive = photo.id === hoveredPhotoId;

            return (
              <div 
                key={photo.id}
                onMouseEnter={() => setHoveredPhotoId(photo.id)}
                onClick={() => openLightbox(photo.id)}
                className={`relative break-inside-avoid overflow-hidden border transition-all duration-500 cursor-pointer group rounded-none ${
                  isActive 
                    ? 'border-gold/40 shadow-lg shadow-gold/[0.02] bg-charcoal text-left' 
                    : 'border-ivory/5 bg-charcoal-light text-left'
                }`}
              >
                {/* Image */}
                <div className={`relative ${heightClass} overflow-hidden`}>
                  <img 
                    src={photo.url} 
                    alt={photo.title}
                    className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                      isActive ? 'scale-105' : 'scale-100'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent transition-opacity duration-500 ${
                    isActive ? 'opacity-85' : 'opacity-60'
                  }`}></div>
                </div>

                {/* Overlying Details */}
                <div className={`absolute bottom-0 left-0 w-full p-6 flex flex-col justify-end transition-all duration-500 ${
                  isActive ? 'translate-y-0' : 'translate-y-3'
                }`}>
                  <span className="font-mono text-[8px] tracking-[0.25em] text-gold uppercase mb-1">{photo.category}</span>
                  <h4 className="font-serif text-lg text-ivory mb-1 font-bold">{photo.title}</h4>
                  <p className={`font-sans text-xs text-ivory/60 leading-relaxed font-light transition-opacity duration-500 delay-100 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}>
                    {photo.description}
                  </p>
                  
                  {/* Micro Interaction Indicator */}
                  <div className={`absolute right-6 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border bg-charcoal/80 flex items-center justify-center transition-all duration-500 ${
                    isActive ? 'opacity-100 border-gold' : 'opacity-0 border-ivory/10'
                  }`}>
                    <Maximize2 className="w-3.5 h-3.5 text-gold" style={{ strokeWidth: '3' }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Intuitively Rich Fullscreen Zoom Lightbox Dialog */}
        {lightboxIndex !== null && (
          <div 
            id="lightbox-backdrop"
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8 animate-fade-in"
          >
            {/* Close Button */}
            <button 
              onClick={closeLightbox}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-3 rounded-full bg-white/5 border border-white/10 text-ivory hover:text-gold hover:border-gold/35 transition-colors cursor-pointer z-50"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Main Lightbox Frame */}
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="relative max-w-5xl w-full bg-charcoal-light border border-white/10 shadow-2xl flex flex-col md:flex-row overflow-hidden rounded-none"
            >
              {/* Left Side: Image Container */}
              <div className="flex-1 bg-[#090A0A] flex items-center justify-center p-6 md:p-12 relative min-h-[320px] md:min-h-[500px]">
                <img 
                  src={GALLERY_PHOTOS[lightboxIndex].url} 
                  alt={GALLERY_PHOTOS[lightboxIndex].title} 
                  className="max-h-[45vh] md:max-h-[65vh] w-auto object-contain mx-auto"
                />
                
                {/* Mobile Navigation overlay */}
                <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none md:hidden">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 rounded-full bg-charcoal/80 border border-white/10 text-gold pointer-events-auto cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2.5 rounded-full bg-charcoal/80 border border-white/10 text-gold pointer-events-auto cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Right Side: Details Pane */}
              <div className="w-full md:w-80 p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/5 bg-charcoal-light text-left">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-gold tracking-[0.25em] uppercase bg-[#0f1010] border border-ivory/5 py-1 px-3">
                      {GALLERY_PHOTOS[lightboxIndex].category}
                    </span>
                    <span className="text-[9px] font-mono text-ivory/30 tracking-[0.2em] uppercase">
                      {lightboxIndex + 1} / {GALLERY_PHOTOS.length}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl text-white font-light italic leading-tight">
                      {GALLERY_PHOTOS[lightboxIndex].title}
                    </h3>
                    <div className="w-12 h-[1px] bg-gold/50"></div>
                  </div>

                  <p className="font-sans text-xs text-ivory/70 leading-relaxed font-light">
                    {GALLERY_PHOTOS[lightboxIndex].description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/5 space-y-4">
                  {/* Desktop arrows in description pane footer */}
                  <div className="hidden md:flex items-center gap-3">
                    <button
                      onClick={handlePrev}
                      className="p-2 rounded-full bg-white/5 border border-white/10 text-ivory hover:text-gold hover:border-gold/30 transition-all cursor-pointer"
                      title="Previous"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="p-2 rounded-full bg-white/5 border border-white/10 text-ivory hover:text-gold hover:border-gold/30 transition-all cursor-pointer"
                      title="Next"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <span className="font-mono text-[9px] text-ivory/40 uppercase ml-auto font-medium">Navigate</span>
                  </div>

                  <div className="flex items-center gap-1.5 font-mono text-[8px] text-ivory/30">
                    <Compass className="w-3.5 h-3.5" />
                    <span className="uppercase tracking-widest">AUTHENTIC SHOT RECORDED AT HEARTH</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
