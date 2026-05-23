import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, BookOpen, Clock, Heart, Award, Sparkles, MapPin, ArrowRight, X, Flame, Wine, ShieldAlert, UtensilsCrossed } from 'lucide-react';
import { HERO_IMAGE, TASTING_COURSES } from '../data';
import { getItemDetailsMap } from './MenuSection';

// Import local image assets
import chefStoryImage from '@/assets/hearth_baking.jpeg';
import sanctuaryBoothsImage from '@/assets/booths.jpeg';
import sommelierCellarImage from '@/assets/cellar.jpeg';
import privateChamberImage from '@/assets/private_room.jpeg';


interface HomeSectionProps {
  setCurrentView: (view: string) => void;
}

export default function HomeSection({ setCurrentView }: HomeSectionProps) {
  const [selectedDetailItem, setSelectedDetailItem] = useState<{
    id: string;
    name: string;
    description: string;
    price?: number;
    category?: string;
    act?: string;
    badge?: string;
    imageUrl?: string;
    labels?: string[];
  } | null>(null);

  // Lock scroll when modal is open
  useEffect(() => {
    if (selectedDetailItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedDetailItem]);

  const handleCTAClick = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="homepage-root" className="w-full flex flex-col bg-charcoal min-h-screen">
      
      {/* 1. Cinematic Hero Section */}
      <section 
        id="hero-section"
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Dynamic Ken-burns Background Scaling */}
        <div className="absolute inset-0 z-0">
          <img 
            src={HERO_IMAGE} 
            alt="Ember and Ivy Luxury Dining Interior"
            className="w-full h-full object-cover object-center scale-[1.05] animate-[pulse_10s_ease-in-out_infinite]"
            referrerPolicy="no-referrer"
          />
          {/* Elegant deep atmospheric gradients & vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/80"></div>
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-charcoal/60 to-transparent"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
          
          {/* Subtle Michelin Prestige Badge */}
          <div className="space-y-2 mb-4 animate-fade-in">
            <p className="font-sans text-[10px] uppercase tracking-[0.5em] text-gold font-light">The Michelin Experience</p>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light italic text-ivory tracking-tight mb-8 leading-[1.05] max-w-5xl animate-fade-in delay-100">
            A dining experience shaped by <span className="text-gold">fire</span>, season, and craft.
          </h1>

          <p className="font-sans text-xs sm:text-sm md:text-base text-ivory/80 tracking-[0.16em] uppercase font-light max-w-2xl mb-12 leading-relaxed animate-fade-in delay-200">
            London's avant-garde open flame culinary hearth. Melding premium aged meats, biodynamic wines, and slow-aged forest embers.
          </p>

          {/* Majestic Interactive CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 animate-fade-in delay-300 w-full justify-center max-w-md">
            <button
              onClick={() => handleCTAClick('reservations')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gold text-charcoal font-sans text-[11px] uppercase tracking-widest font-bold px-8 py-4.5 rounded-none hover:bg-ivory hover:text-charcoal transition-colors duration-300 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>RESERVE A TABLE</span>
            </button>
            <button
              onClick={() => handleCTAClick('menu')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-transparent border border-white/20 text-ivory font-sans text-[11px] uppercase tracking-widest hover:border-gold hover:text-gold px-8 py-4.5 rounded-none transition-colors duration-300 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>EXPLORE MENU</span>
            </button>
          </div>
        </div>

        {/* Floating Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50 hover:opacity-100 transition-opacity">
          <span className="font-mono text-[9px] tracking-[0.3em] text-ivory/50">SCROLL DOWN TO INITIATE</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-gold to-transparent animate-bounce"></div>
        </div>
      </section>

      {/* 2. Brand Philosopy / Opening Hours Bento Grid */}
      <section 
        id="philosophy-section"
        className="relative py-24 md:py-36 bg-gradient-to-b from-charcoal to-charcoal-light border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
            
            {/* The Cinematic Concept Statement */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="font-mono text-[10px] tracking-[0.3em] text-gold mb-4 uppercase">PHILOSOPHY IN ACTION</span>
              <h2 className="font-serif text-3xl sm:text-5xl italic font-normal tracking-tight text-ivory leading-tight mb-8">
                “Fire is the purest companion. It cannot be tamed, only spoken to.”
              </h2>
              <p className="font-sans text-sm md:text-base text-ivory/70 leading-relaxed font-light mb-6 space-y-4">
                At Ember & Ivy, our core culinary framework hinges entirely on woodfire. We burn split white oak, cherry, and silver birch logs daily down to pure red-hot coals. This traditional method infuses deep, delicate caramelization that completely elevates raw seafood, complex aged organic game, and fresh heirloom produce.
              </p>
              <p className="font-sans text-sm md:text-base text-ivory/70 leading-relaxed font-light mb-8">
                Each dish is treated as a narrative. We honor old-school curing, slow fermentation, cold-smokes, and raw-flame intense flash cooking.
              </p>
              
              <div className="flex flex-wrap items-center gap-6 mt-2 pt-6 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-gold text-xs font-mono font-bold">100%</div>
                  <div>
                    <h4 className="text-[11px] font-mono tracking-widest text-ivory font-bold uppercase">ORGANIC SOURCING</h4>
                    <p className="text-[10px] text-ivory/50">Every ingredient traced to local farms</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-gold text-xs font-mono font-bold">45d</div>
                  <div>
                    <h4 className="text-[11px] font-mono tracking-widest text-ivory font-bold uppercase">SALT-AGED MEATS</h4>
                    <p className="text-[10px] text-ivory/50">Dry aged in our in-house brick chambers</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar-style Hours card (Minimalist editorial layout) */}
            <div className="lg:col-span-5 bg-charcoal-light border border-ivory/5 p-8 md:p-10 relative overflow-hidden group rounded-none">
              <div className="flex items-center space-x-3 mb-6">
                <Clock className="w-4 h-4 text-gold" />
                <span className="font-serif text-[13px] tracking-[0.25em] text-ivory uppercase font-bold">JOURNAL OF TIME</span>
              </div>
              
              <p className="font-sans text-[10px] tracking-[0.15em] text-ivory/40 mb-8 uppercase">Opening hours for reservations & walk-ins</p>
              
              <div className="space-y-6">
                <div className="flex justify-between border-b border-ivory/5 pb-3">
                  <span className="font-mono text-xs text-ivory/80 tracking-wide">Wednesday – Thursday</span>
                  <span className="font-mono text-xs text-gold">17:30 – 23:00</span>
                </div>
                <div className="flex justify-between border-b border-ivory/5 pb-3">
                  <span className="font-mono text-xs text-ivory/80 tracking-wide font-medium">Friday – Saturday</span>
                  <span className="font-mono text-xs text-gold">17:00 – 00:00</span>
                </div>
                <div className="flex justify-between border-b border-ivory/5 pb-3">
                  <span className="font-mono text-xs text-ivory/80 tracking-wide font-medium">Sunday Luxury Brunch</span>
                  <span className="font-mono text-xs text-gold">11:30 – 16:30</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="font-mono text-xs text-ivory/40 tracking-wide">Monday – Tuesday</span>
                  <span className="font-mono text-xs text-ivory/30 italic">Closed (Preparation)</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-ivory/5 text-center">
                <span className="font-serif italic text-xs text-ivory/40 mb-3 block">“Strict wood foraging takes place on off-service days.”</span>
                <button
                  onClick={() => handleCTAClick('contact')}
                  className="inline-flex items-center text-[10px] tracking-widest font-sans text-gold hover:text-ivory uppercase transition-colors duration-300 cursor-pointer"
                >
                  <span>SEE ACCESS SYSTEM</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Immersive Seasonal Tasting Menu Preview */}
      <section 
        id="tasting-preview"
        className="relative py-24 bg-charcoal border-b border-white/5 overflow-hidden"
      >
        {/* Soft glowing ambient circle behind */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-[10px] tracking-[0.4em] text-gold uppercase block mb-3 pl-1">THE SIGNATURE EXPEDITION</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-ivory tracking-tight mb-4">
              Seasonal Tasting Menu
            </h2>
            <p className="text-xs sm:text-sm font-sans font-light text-ivory/60 leading-relaxed uppercase tracking-[0.15em]">
              Four Acts curated by Executive Chef Marcian Ivy. Complete pairing matched by lead Sommelier.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TASTING_COURSES.map((course, idx) => (
              <div 
                key={course.id}
                onClick={() => setSelectedDetailItem({
                  id: course.id,
                  name: course.title,
                  description: course.description,
                  badge: course.badge,
                  act: course.act,
                  imageUrl: course.imageUrl,
                  labels: course.labels
                })}
                className="bg-charcoal-light border border-ivory/5 hover:border-gold/35 p-8 transition-all duration-500 flex flex-col justify-between group min-h-[340px] rounded-none cursor-pointer hover:scale-[1.01] active:scale-[0.995]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[10px] tracking-widest text-gold font-light">{course.act}</span>
                    <span className="font-mono text-[8px] border border-gold/30 px-2 py-0.5 text-gold uppercase tracking-widest rounded-none">{course.badge}</span>
                  </div>
                  <h3 className="font-serif text-xl font-light italic tracking-tight text-ivory mb-3 group-hover:text-gold transition-colors duration-300">
                    {course.title}
                  </h3>
                  <p className="font-sans text-xs text-ivory/70 leading-relaxed font-light">
                    {course.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-ivory/5 flex items-center justify-between w-full">
                  <div className="flex gap-1">
                    {course.labels?.map((lbl) => (
                      <span key={lbl} className="font-mono text-[8.5px] text-ivory/40 border border-ivory/5 px-1.5 py-0.5 rounded-none" title={lbl === 'VG' ? 'Vegetarian' : lbl === 'GF' ? 'Gluten-Free' : 'Dairy-Free'}>
                        {lbl}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-[8.5px] tracking-wider text-gold/40 group-hover:text-gold uppercase underline transition-colors">
                    PROFILE [+]
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 bg-charcoal-light max-w-xl mx-auto border border-ivory/5 p-6 animate-fade-in rounded-none">
            <span className="font-mono text-[11px] tracking-widest text-gold block mb-2 font-light">FOUR COMPLETED ACTS — £125</span>
            <p className="text-[10px] text-ivory/40 font-sans tracking-[0.12em] uppercase mb-4">Beverage Matchings: Sommelier standard (£95) or Grand Cru Selection (£165)</p>
            <button
              onClick={() => handleCTAClick('menu')}
              className="inline-flex items-center font-sans font-light text-[10px] text-gold hover:text-ivory tracking-[0.2em] uppercase cursor-pointer"
            >
              <span>DISCOVER SPECIFICATIONS</span>
              <ArrowRight className="w-3 h-3 ml-1.5" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. Culinary Chef Story Preview */}
      <section 
        id="chef-story-preview"
        className="relative py-24 md:py-32 bg-charcoal-light border-b border-white/5 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Fire Hearth Cinematic Image with Decorative editorial frame lines */}
            <div className="lg:col-span-5 relative group">
              <div className="relative overflow-hidden border border-ivory/5 aspect-[4/5] bg-charcoal rounded-none">
                {/* Hairline deco overlay */}
                <div className="absolute top-4 left-4 w-12 h-px bg-gold/20"></div>
                <div className="absolute top-4 left-4 h-12 w-px bg-gold/20"></div>
                
                <img 
                  src={chefStoryImage}
                  alt="Executive Chef Marcian Ivy roasting organic duck"
                  className="w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-102"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-charcoal-light/95 border border-ivory/5 rounded-none">
                  <p className="font-sans text-[8px] tracking-[0.3em] text-gold uppercase mb-1">CRAFT CAPTAINS</p>
                  <p className="font-serif text-xs md:text-sm tracking-wide text-ivory italic">Chef Marcian Ivy & Elena Brooks</p>
                </div>
              </div>
            </div>

            {/* Chef Bio Text */}
            <div className="lg:col-span-7 flex flex-col justify-center lg:pl-6">
              <span className="font-mono text-[10px] tracking-[0.3em] text-gold mb-3 uppercase block">CULINARY SOUL</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-ivory mb-6 leading-tight">
                Crafted by Fire, <br/>Aged in Woods.
              </h2>
              <p className="font-sans text-sm md:text-base text-ivory/70 leading-relaxed font-light mb-6 space-y-4">
                "Our technique remains purposefully simple, almost prehistoric. Wood, raw coal, salt, and patient time. When we slow-roast aged venison over cherrywood embers or steep high-acid cellar juices with wild mushrooms, we are unlocking elements that have existed deep within gastronomy for centuries."
              </p>
              <p className="font-sans text-xs sm:text-sm text-ivory/60 leading-relaxed italic mb-8">
                Born in Kent's rich woodland region, Chef Marcian Ivy trained on custom solid iron hearth systems in Copenhagen and Spain. At Ember & Ivy, he blends authentic Michelin precision with primeval heat.
              </p>

              <div>
                <button
                  onClick={() => handleCTAClick('story')}
                  className="inline-flex items-center space-x-2.5 bg-transparent border border-ivory/10 hover:border-gold text-ivory/90 hover:text-gold text-[10px] tracking-widest uppercase px-6 py-4 rounded-none transition-all duration-300 cursor-pointer font-sans"
                >
                  <span>BROWSE FORAGING ARCHIVES</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Highly Elegant Mini Gallery Showcase */}
      <section 
        id="mini-gallery-section"
        className="py-24 bg-charcoal border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <div>
              <span className="font-mono text-[10px] tracking-[0.4em] text-gold uppercase block mb-2">IMMERSIVE SPACES</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-ivory tracking-tight">The Ambience</h2>
            </div>
            <button
              onClick={() => handleCTAClick('gallery')}
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 border-b border-gold pb-1 font-mono text-[10px] text-gold hover:text-gold-hover tracking-widest uppercase cursor-pointer"
            >
              <span>ENTER INTUITIVE LIGHTBOX GALLERY</span>
              <ArrowRight className="w-3.5 h-3.5 text-gold" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative overflow-hidden border border-ivory/5 aspect-[4/3] bg-charcoal group rounded-none">
              <img 
                src={sanctuaryBoothsImage}
                alt="Sanctuary Booths"
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#0F0F0F]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <p className="font-sans text-[8px] tracking-[0.25em] text-gold uppercase">01 . THE SANCTUARY</p>
                  <h4 className="font-serif text-sm tracking-wide text-ivory italic">Chestnut leather private alcoves</h4>
                </div>
              </div>
            </div>
            
            <div className="relative overflow-hidden border border-ivory/5 aspect-[4/3] bg-charcoal group rounded-none">
              <img 
                src={sommelierCellarImage}
                alt="Sommelier Cellar"
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#0F0F0F]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <p className="font-sans text-[8px] tracking-[0.25em] text-gold uppercase">02 . BIODYNAMIC CELLARS</p>
                  <h4 className="font-serif text-sm tracking-wide text-ivory italic">Over three hundred organic bottles</h4>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden border border-ivory/5 aspect-[4/3] bg-charcoal group rounded-none">
              <img 
                src={privateChamberImage}
                alt="Private Chamber"
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#0F0F0F]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <p className="font-sans text-[8px] tracking-[0.25em] text-gold uppercase">03 . AN INTENSE ENCLAVE</p>
                  <h4 className="font-serif text-sm tracking-wide text-ivory italic">Twelve seat live slab ash counter</h4>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Simple Trust Badging Panel */}
      <section className="bg-charcoal-light py-12 border-b border-ivory/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-6 opacity-40">
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-gold" style={{ strokeWidth: '1px' }} />
            <span className="font-sans text-[9px] tracking-[0.25em] text-ivory uppercase font-light">Best New Restaurant Nominee - London 2025</span>
          </div>
          <div className="w-1 h-1 bg-gold/40 hidden sm:block"></div>
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-gold" style={{ strokeWidth: '1px' }} />
            <span className="font-sans text-[9px] tracking-[0.25em] text-ivory uppercase font-light">100% Sustainable Wood Harvest Certified</span>
          </div>
          <div className="w-1 h-1 bg-gold/40 hidden sm:block"></div>
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-gold" style={{ strokeWidth: '1px' }} />
            <span className="font-sans text-[9px] tracking-[0.25em] text-ivory uppercase font-light">Located in London's Hearth District</span>
          </div>
        </div>
      </section>

      {/* Cinematic Culinary Detail Modal Overlay */}
      {selectedDetailItem && createPortal(
        (() => {
          const details = getItemDetailsMap(selectedDetailItem.id);
          return (
            <div 
              className="fixed inset-0 bg-black/85 backdrop-blur-md z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8 animate-fade-in"
              onClick={() => setSelectedDetailItem(null)}
            >
              <div 
                className="relative w-full max-w-4xl bg-[#121212] border border-gold/30 rounded-none shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[92vh] md:max-h-[85vh] animate-scale-up"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Action Trigger */}
                <button 
                  onClick={() => setSelectedDetailItem(null)}
                  className="absolute top-4 right-4 z-50 p-2 bg-black/60 border border-gold/30 hover:bg-gold hover:text-charcoal duration-300 text-gold transition-all"
                  aria-label="Close Profile"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Left Visual Column */}
                <div className="w-full md:w-5/12 h-64 md:h-auto overflow-hidden relative shrink-0 bg-black border-r border-gold/10 text-left">
                  {selectedDetailItem.imageUrl ? (
                    <img 
                      src={selectedDetailItem.imageUrl} 
                      alt={selectedDetailItem.name} 
                      className="w-full h-full object-cover grayscale-[15%] brightness-90 animate-slow-zoom"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col justify-center items-center text-gold/30 font-serif">
                      <UtensilsCrossed className="w-12 h-12 mb-3 opacity-30" />
                      <span>Cinematic Display</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t via-transparent from-[#121212] sm:from-transparent"></div>
                  
                  {/* Visual Atmospheric Accents */}
                  <div className="absolute bottom-6 left-6 pr-6 z-10">
                    <span className="font-mono text-[9px] tracking-[0.3em] text-gold uppercase block mb-1">HEARTH PREPARATION</span>
                    <h4 className="font-serif italic text-lg sm:text-xl text-white font-light lowercase leading-snug">
                      "{selectedDetailItem.act || selectedDetailItem.category || 'seasonal selection'}"
                    </h4>
                  </div>

                  {/* Float Badge */}
                  {selectedDetailItem.badge && (
                    <div className="absolute top-4 left-4">
                      <span className="font-mono text-[8px] tracking-[0.2em] bg-charcoal/95 border border-gold text-gold px-2.5 py-1 uppercase font-bold">
                        {selectedDetailItem.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Right Textual/Narrative Column */}
                <div className="w-full md:w-7/12 p-6 sm:p-8 md:p-10 overflow-y-auto flex flex-col justify-between max-h-[60vh] md:max-h-none">
                  
                  {/* Inner scroll wrapper */}
                  <div className="space-y-6 text-left">
                    
                    {/* Header Branding */}
                    <div>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="font-mono text-[9px] tracking-widest text-gold uppercase">PLATE PROFILE</span>
                        <div className="w-4 h-[1px] bg-gold/50"></div>
                        {selectedDetailItem.price && (
                          <span className="font-mono text-[9px] text-ivory/50 font-semibold uppercase">INDIVIDUAL DECREE</span>
                        )}
                      </div>
                      
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                        <h3 className="font-serif text-2xl sm:text-3xl text-white italic font-normal tracking-tight">
                          {selectedDetailItem.name}
                        </h3>
                        {selectedDetailItem.price && (
                          <span className="font-serif text-lg sm:text-xl text-gold pb-0.5 sm:ml-4 font-light">
                            £{selectedDetailItem.price}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Core Description Vision */}
                    <div className="bg-charcoal-light/35 border-l-2 border-gold/45 p-4 italic font-serif text-ivory/80 text-xs sm:text-sm leading-relaxed">
                      "{selectedDetailItem.description}"
                    </div>

                    {/* Dynamic Recipe Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                      
                      {/* What it Has (Ingredients) */}
                      <div className="space-y-2 border-b border-white/5 pb-4 sm:border-none sm:pb-0">
                        <span className="font-mono text-[9.5px] tracking-[0.15em] text-gold uppercase font-semibold flex items-center gap-1.5">
                          <Flame className="w-3.5 h-3.5 text-gold/80" /> COMPOSITION & ELEMENTS
                        </span>
                        <ul className="space-y-1.5 pl-1">
                          {details.ingredients.map((ing, idx) => (
                            <li key={idx} className="font-sans text-xs text-ivory/75 flex items-start gap-2 leading-snug">
                              <span className="w-1.5 h-1.5 rounded-full bg-gold/45 mt-1.5 shrink-0"></span>
                              <span className="font-light">{ing}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Sourcing Stories */}
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <span className="font-mono text-[9.5px] tracking-[0.15em] text-gold uppercase font-semibold block">
                            TERRITORIAL HERITAGE
                          </span>
                          <p className="font-sans text-xs text-ivory/70 leading-relaxed font-light">
                            {details.sourcing}
                          </p>
                        </div>

                        <div className="space-y-1 pt-1">
                          <span className="font-mono text-[9.5px] tracking-[0.15em] text-gold uppercase font-semibold block">
                            FIRE TECHNIQUE
                          </span>
                          <p className="font-sans text-xs text-ivory/70 leading-relaxed font-light">
                            {details.chemistry}
                          </p>
                        </div>
                      </div>

                    </div>

                    {/* Wine Match Row */}
                    <div className="bg-[#161616] border border-gold/15 p-4 rounded-none space-y-1.5">
                      <span className="font-mono text-[9px] tracking-widest text-gold/90 uppercase font-semibold flex items-center gap-2">
                        <Wine className="w-3.5 h-3.5 text-gold" style={{ strokeWidth: '1.5px' }} /> SOMMELIER COMPANION MATCH
                      </span>
                      <p className="font-serif text-xs text-ivory/80 italic pl-5 leading-normal">
                        {details.wineRecommendation}
                      </p>
                    </div>

                    {/* Allergen & Diet Row */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/5 text-[10px]">
                      <div className="flex items-center gap-2 text-ivory/50 animate-fade-in">
                        <ShieldAlert className="w-3.5 h-3.5 text-gold/60" />
                        <span className="font-mono uppercase tracking-wider">CONCIERGE SEGREGATION:</span>
                        <span className="font-sans font-light text-ivory/70">{details.allergens.join(', ')}</span>
                      </div>
                      
                      {selectedDetailItem.labels && selectedDetailItem.labels.length > 0 && (
                        <div className="flex gap-1.5">
                          {selectedDetailItem.labels.map((lbl) => (
                            <span key={lbl} className="font-mono text-[8px] bg-gold/10 border border-gold/25 text-gold px-2 py-0.5 uppercase tracking-wide">
                              {lbl}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Bottom Controls / CTA */}
                  <div className="mt-8 pt-4 border-t border-white/5 flex flex-col sm:flex-row gap-3 items-center justify-between">
                    <span className="font-sans text-[8.5px] text-ivory/30 uppercase tracking-[0.2em] hidden sm:inline-block leading-none">
                      EMBER & IVY SENSE MAPS — EST. 2026
                    </span>
                    <div className="flex gap-3 w-full sm:w-auto ml-auto">
                      <button
                        onClick={() => setSelectedDetailItem(null)}
                        className="w-full sm:w-auto bg-[#1A1A1A] hover:bg-[#2A2A2A] text-ivory/80 border border-white/10 px-5 py-2.5 font-mono text-[10px] tracking-widest uppercase transition-all duration-300 rounded-none cursor-pointer text-center"
                      >
                        Return
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          );
        })(),
        document.body
      )}

    </div>
  );
}
