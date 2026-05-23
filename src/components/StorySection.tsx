import React, { useState } from 'react';
import { Flame, Compass, Heart, Globe, Award, Sparkles, MapPin, ArrowRight, UserCheck } from 'lucide-react';

// Import local image asset
import kitchenHearthImage from '@/assets/hearth_baking.jpeg';


export default function StorySection() {
  const [activeTab, setActiveTab] = useState<'origin' | 'wood' | 'suppliers'>('origin');

  const woods = [
    {
      name: 'Split White Oak',
      heat: '95%',
      smoke: 'Mild & Elegant',
      pairing: '45-Day Dry-Aged Ribeye, Venison Loin, Wild Forest mushrooms',
      desc: 'The workhorse of our wood hearth, providing consistent high-intensity structural heat. We mature our oak splits outdoors for twelve full months before service.',
      color: 'bg-amber-600'
    },
    {
      name: 'Wild Orchard Cherrywood',
      heat: '80%',
      smoke: 'Sweet & Deep Fruity',
      pairing: 'Ember-roasted Duck, caramelized bitter chocolate finales',
      desc: 'Sourced from abandoned Kent gardens. Releases a sweet, highly nostalgic cloud of smoke that infuses game-meat skins with a deep purple hue.',
      color: 'bg-red-500'
    },
    {
      name: 'Silver Birch Bark',
      heat: '65%',
      smoke: 'Crisp & Incense-like',
      pairing: 'Diver Scallops, Halibut, cold-smoked oyster cups',
      desc: 'Sourced from sustainable forest floor clearings. We flash-burn the thin papery birch bark to introduce brief, intensely fragrant, mineral-like smoke currents.',
      color: 'bg-amber-300'
    }
  ];

  const suppliers = [
    {
      name: 'Hearth District Farms',
      location: 'Kent, England',
      product: 'Heirloom Brassicas, Root Veg, Wild Herbs',
      desc: 'Rested on dynamic organic biodynamic compost. They grow custom miniature heirloom white carrots, salt-baked beets, and bitter wild flowers exclusively for our Act menus.'
    },
    {
      name: 'Brixham Trawler "Gleaner"',
      location: 'Devon Shorelines',
      product: 'Diver Scallops, Wild turbot, Razor Clams',
      desc: 'Captained by Arthur Finch. Hand-dived scallops are transported directly in sea-water tanks, arriving at our prep counter under five hours from harvest.'
    },
    {
      name: 'Maldon Salt Vaults',
      location: 'Essex Coastlines',
      product: 'In-house smoked crystal salt blocks',
      desc: 'Hand-raked sea-water crystal panels. We cold-smoke these white crystal pyramids with spent birchwood and oak embers in our hearth room for twenty-four hours.'
    }
  ];

  return (
    <div id="story-page" className="w-full bg-charcoal min-h-screen pt-24 pb-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <span className="font-mono text-[10px] tracking-[0.4em] text-gold uppercase block mb-3">OUR FOUNDING CHARTER</span>
          <h1 className="font-serif text-4xl sm:text-6xl text-ivory tracking-tight mb-4">Shaped by Embers</h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-4"></div>
          <p className="font-sans text-xs sm:text-sm font-light text-ivory/70 max-w-2xl mx-auto leading-relaxed uppercase tracking-widest leading-relaxed">
            The primeval chronicle of ancient wood flames, hand-foraged leaves, and artisanal partnerships.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex gap-2 border-b border-white/5 pb-4">
            {[
              { id: 'origin', label: 'THE FOUNDERS ORIGIN' },
              { id: 'wood', label: 'WOOD & FORAGING METRICS' },
              { id: 'suppliers', label: 'LOCAL PARTNERS' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2 px-4 font-mono text-[10px] md:text-sm tracking-widest transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'text-gold border-b-2 border-gold font-bold' 
                    : 'text-ivory/50 hover:text-ivory'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ===================== TAB 1: THE ORIGIN STORIES ===================== */}
        {activeTab === 'origin' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center animate-fade-in">
            {/* Artistic text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-[9px] tracking-widest text-gold uppercase block">THE CHRONICLE</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-white italic">"A rebellion against sanitized gas pipelines."</h2>
              
              <p className="font-sans text-xs sm:text-sm text-ivory/70 leading-relaxed font-light text-justify">
                Ember & Ivy was born out of a stark, primeval necessity. Executive Chef Marcian Ivy, spent years working inside hyper-rational, fully automated kitchens. Yet, he noticed something vital was missing—the raw, chaotic, magical texture that only live fire brings to organic cells.
              </p>
              
              <p className="font-sans text-xs sm:text-sm text-ivory/70 leading-relaxed font-light text-justify">
                "Modern cooking has become too predictable, too technical. In Copenhagen, I sat by a beach fire watching locals grill wild mackerels directly on smoking driftwood. The flavor was smoky, wild, sweet, and unbelievably alive. I knew I had to devote my career to mastering the delicate language of embers."
              </p>

              <p className="font-sans text-xs sm:text-sm text-ivory/70 leading-relaxed font-light text-justify">
                In 2026, Marcian aligned with Elena Brooks, a master somatic sommelier focused on organic, low-intervention biodynamic wines. Together, they established our Sanctuary in London’s Hearth District. A space dedicated to primeval temperature controls and cellar vaults.
              </p>

              <div className="pt-6 border-t border-white/5 flex gap-4">
                <div className="bg-white/[0.02] border border-white/10 p-4 w-1/2">
                  <Flame className="w-5 h-5 text-gold mb-2" />
                  <h4 className="font-mono text-[10px] text-ivory tracking-wider uppercase font-bold">100% RAW FIRE</h4>
                  <p className="text-[10px] text-ivory/50">Zero gas pipelines or electric cooktops used in active service.</p>
                </div>
                <div className="bg-white/[0.02] border border-white/10 p-4 w-1/2">
                  <Globe className="w-5 h-5 text-gold mb-2" />
                  <h4 className="font-mono text-[10px] text-ivory tracking-wider uppercase font-bold">CIRCULAR CELLAR</h4>
                  <p className="text-[10px] text-ivory/50">Every bottle is sourced strictly from dynamic biodynamic soils.</p>
                </div>
              </div>
            </div>

            {/* Chef image placeholder / visual graphic */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-1 bg-gold/10 blur-xl"></div>
              <div className="relative border border-white/10 aspect-[3/4] bg-charcoal overflow-hidden group">
                <img 
                  src={kitchenHearthImage}
                  alt="Our kitchen fire hearth"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        )}

        {/* ===================== TAB 2: WOOD SPECS & METRICS ===================== */}
        {activeTab === 'wood' && (
          <div className="space-y-12 animate-fade-in">
            <div className="text-center max-w-xl mx-auto">
              <p className="font-mono text-[9px] text-gold/60 uppercase tracking-widest mb-2">THERMAL SPEC SHEET</p>
              <h3 className="font-serif text-2xl text-white">Three Woods, Three Aromas</h3>
              <p className="font-sans text-xs text-ivory/50 mt-1">We balance wood humidity levels exactly at 14% for optimal combustion metrics.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {woods.map((wood) => (
                <div 
                  key={wood.name}
                  className="bg-charcoal-card border border-white/10 p-8 flex flex-col justify-between hover:border-gold/30 transition-all rounded-none"
                >
                  <div>
                    <h4 className="font-serif text-lg text-white mb-2 font-bold">{wood.name}</h4>
                    <span className="font-mono text-[9px] text-gold/80 block mb-6 uppercase tracking-widest">Sourced Sustainable Kent Woods</span>
                    
                    {/* Visual gauges */}
                    <div className="space-y-4 mb-6">
                      <div>
                        <div className="flex justify-between text-[10px] font-mono mb-1">
                          <span className="text-ivory/60">HEARTH TEMPERATURE:</span>
                          <span className="text-gold font-bold">{wood.heat}</span>
                        </div>
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                          <div className={`h-full ${wood.color}`} style={{ width: wood.heat }}></div>
                        </div>
                      </div>

                      <div className="text-[10px] font-mono leading-relaxed pt-1.5">
                        <p className="text-ivory/60"><strong className="text-gold font-light">SMOKE PROFILE: </strong>{wood.smoke}</p>
                      </div>
                    </div>

                    <p className="font-sans text-xs text-ivory/70 leading-relaxed font-light mt-4">
                      {wood.desc}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-white/5">
                    <span className="font-mono text-[8px] text-gold/60 uppercase tracking-widest block mb-1">IDEAL DIETARY PAIRING:</span>
                    <p className="font-sans text-[11px] text-ivory/80 italic">{wood.pairing}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================== TAB 3: LOCAL PARTNERS ===================== */}
        {activeTab === 'suppliers' && (
          <div className="space-y-12 animate-fade-in">
            <div className="text-center max-w-xl mx-auto">
              <p className="font-mono text-[9px] text-gold/60 uppercase tracking-widest mb-2">DYNAMIC NETWORK</p>
              <h3 className="font-serif text-2xl text-white">The Sourcing Ledger</h3>
              <p className="font-sans text-xs text-ivory/50 mt-1">Honest, fair-trade partnerships that feed our hearth chambers weekly.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {suppliers.map((sup) => (
                <div 
                  key={sup.name}
                  className="bg-gradient-to-b from-white/[0.02] to-white/[0.05] border border-white/5 p-8 flex flex-col justify-between hover:border-gold/25 transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center bg-gold/5 text-gold">
                        <UserCheck className="w-4 h-4 text-gold" />
                      </div>
                      <div>
                        <h4 className="font-serif text-base text-white font-bold">{sup.name}</h4>
                        <span className="font-mono text-[9px] text-gold/50">{sup.location}</span>
                      </div>
                    </div>
                    
                    <span className="font-mono text-[9px] bg-gold/10 px-2 py-0.5 rounded-full text-gold uppercase inline-block">
                      {sup.product}
                    </span>

                    <p className="font-sans text-xs text-ivory/70 leading-relaxed font-light">
                      {sup.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
