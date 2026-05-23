import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Sparkles, Wine, GlassWater, Leaf, Check, HelpCircle, UtensilsCrossed, Info, X, Flame, ShieldAlert, Award } from 'lucide-react';
import { MENU_ITEMS, TASTING_COURSES, WINE_PAIRINGS } from '../data';
import { MenuItem } from '../types';

export const getItemDetailsMap = (id: string) => {
  const details: Record<string, {
    ingredients: string[];
    sourcing: string;
    chemistry: string;
    allergens: string[];
    wineRecommendation: string;
  }> = {
    'tc1': {
      ingredients: ['Organic Isle of Wight Heirloom Tomatoes', 'House-Whipped Sheep Ricotta', 'Compressed Cucumber Ribbon', 'Opal Basil Oil', 'Charred Sourdough Crumble'],
      sourcing: 'Locally and sustainably harvested from the warm southern slopes of the Isle of Wight.',
      chemistry: 'Flash smoked directly over young white oak embers to infuse dry organic vapor, then chilled.',
      allergens: ['Dairy (ricotta)', 'Gluten (sourdough - GF alternative available on request)'],
      wineRecommendation: '2021 Keller Riesling Dry (Germany) — crisp limestone minerality.'
    },
    'tc2': {
      ingredients: ['Hand-Dived Orkney Island Scallops', 'White Ponzu reduction', 'Foraged Sea Lettuce & Sea Grapes', 'Frozen Finger Lime Pearl Globules', 'Cold-Pressed Wild Jalapeño Oil'],
      sourcing: 'Responsibly hand-picked by ethical individual divers off clean tidal reefs in Orkney.',
      chemistry: 'Served raw, flash-chilled at sub-zero temperatures using crushed mountain ice blocks.',
      allergens: ['Molluscs/Shellfish'],
      wineRecommendation: '2021 Chablis Grand Cru "Les Clos" — pristine cold mineral tension.'
    },
    'tc3': {
      ingredients: ['Dry-Aged Sladesdown Farm Duck Breast', 'Aged Blackberry Balsamic reduction', 'Heirloom Chicory Hearts', 'Roasted Organic Parsnip Cream', 'Fermented Wild Juniper and Pine Shoot Jus'],
      sourcing: 'Free-range, heritage duck breast dry-aged on the wood rail for 24 days in-house.',
      chemistry: 'Slow-roasted over glowing embers of damp birchwood, then flashed at high heat for sweet crackling skin.',
      allergens: ['Sulphites'],
      wineRecommendation: '2018 Domaine de Trevallon (Provence, France) — dry, dark plum-scented organic Syrah.'
    },
    'tc4': {
      ingredients: ['Criollo Cacao Beans (Madagascar)', 'Lapsang Souchong Smoked Tea Infused Ganache', 'Smoked Sea Salt Crystals', 'Toasted Charcoal Flour Tuile', 'Edible Pure 24K Gold Leaf Sheets'],
      sourcing: 'Direct-trade heirloom cacao beans fermented in wild banana-leaf containers.',
      chemistry: 'Tempered chocolate set in cedar-smoked cold storage boxes.',
      allergens: ['Soy Lecithin (Organic emulsifier)', 'Dairy (Butter in tuile - DF option available)'],
      wineRecommendation: '10-Year Tawny Port Aged Reserve — caramelized raisins and walnut oak scents.'
    },
    'ap1': {
      ingredients: ['Hand-Cut Premium Grade-A Wagyu Beef', 'Mesquite-Smoked Quail Egg Confit', 'Roasted Grass-Fed Veal Bone Marrow Gel', 'Crispy Toasted Sourdough Shards', 'Pickled Caper Leaves'],
      sourcing: 'Acorn-fed pasture-raised Wagyu beef sourced from small family partners in Yorkshire.',
      chemistry: 'Raw minced grade-A cuts hand-folded with warm birch-smoked marrow fat seconds before plating.',
      allergens: ['Gluten (Sourdough - NF option available)', 'Eggs'],
      wineRecommendation: '2016 Brunello di Montalcino DOCG — notes of wild leather, ripe plum, and background oak ash.'
    },
    'ap2': {
      ingredients: ['Spanish Blue-Water Kraken Octopus Tentacles', 'Spiced Spreadable Nduja Emulsion', 'Salt-Crusted Fingerling Potatoes', 'Hand-Whipped Soft Parsley Salsa Verde'],
      sourcing: 'Sustainably wild-caught off Atlantic waters using traditional single-tier clay pots.',
      chemistry: 'Braised in a broth of regional kelp and cork till tender, then intensely charred with high-heat charcoal flint sparks.',
      allergens: ['Molluscs', 'Pork traces (Nduja)'],
      wineRecommendation: '2020 Etna Rosso (Sicily, Italy) — high volcanic mineral saltiness with dried rose notes.'
    },
    'ap3': {
      ingredients: ['Foraged Wild Yellow Chanterelles', 'Subterranean Porcini Mushroom Purée', 'Freshly Harvested Organic Thyme Sprigs', 'Toasted Sweet Chestnut Crumbs'],
      sourcing: 'Hand-picked by our local team in Hampshire woodlands immediately following the autumn dew.',
      chemistry: 'Sauteed quickly with salted clarified butter over direct cherrywood flame tips.',
      allergens: ['Nuts (Chestnut crumble)'],
      wineRecommendation: '2018 Gevrey-Chambertin Burgundy Pinot Noir — magnificent damp autumn soil and earthiness.'
    },
    'mn1': {
      ingredients: ['Hampshire Forest Wild Venison Loin', 'Crushed Juniper Berries and Black Peppercorns', 'Salt-Baked Organic Celeriac Crusts', 'Fermented Hand-Foraged Elderberry', 'Infused Fresh Pine Smoke Vapor'],
      sourcing: 'Wild venison legally managed and sustainably culled in private Hampshire woodlands.',
      chemistry: 'Gently smoked over pine needles, seared on iron platters, rested in warming beech ash.',
      allergens: ['None - pristine local ingredients'],
      wineRecommendation: '2012 Château Palmer Margaux (Bordeaux, France) — spectacular forest floor earthy complexity.'
    },
    'mn2': {
      ingredients: ['Sustainable North Sea Halibut Steaks', 'Hand-Gathered Yellow Fennel Pollen', 'Suckling Young Leeks Confit', 'Champagne and Sweet Whey Beurre Blanc'],
      sourcing: 'Line-caught wild Atlantic halibut deep out in chilly North Sea currents.',
      chemistry: 'En Papillote (baked inside specialized parchment envelopes) with wine steam over gentle coals.',
      allergens: ['Fish', 'Dairy (Beurre Blanc)'],
      wineRecommendation: '2020 Puligny-Montrachet (Burgundy, France) — buttery vanilla oak frame matching buttery halibut.'
    },
    'mn3': {
      ingredients: ['Purple and Gold Heirloom Cauliflower Florets', 'Hand-Sourced Saffron Stigmas from Spain', 'Black Winter Truffle Oil', 'Toasted Italian Pine Nut Flour', 'Fresh Mountain Sorrel Greens'],
      sourcing: 'Biodynamically grown by local growers on rich chalky soil in Surrey hills.',
      chemistry: 'Roasted slow and low inside our brick firebox directly over falling ash wood coals.',
      allergens: ['Nuts (Pine nut dust)'],
      wineRecommendation: '2019 Domaine Huet Vouvray Sec (Loire, France) — rich honeyed dry Chenin with striking limestone zip.'
    },
    'ds1': {
      ingredients: ['Toasted Piemonte Hazelnuts', 'House-Puffed Caramelized Puff Pastry Layers', 'Browned Butter Whipped Custard', 'Rich Dark Cocoa Nibs', 'Single-Estate Sicilian Cold-Pressed Olive Oil'],
      sourcing: 'IGP-certified Tonda Gentile hazelnuts imported directly from Piemonte family farms.',
      chemistry: 'Custard whipped cool, pastries baked at high heat to achieve exactly 82 visible thin flaky tiers.',
      allergens: ['Nuts (Hazelnuts)', 'Dairy', 'Gluten'],
      wineRecommendation: '2017 Sauternes Grand Cru — luxurious balancing sweetness of honey, yellow apricots, and citrus.'
    },
    'ds2': {
      ingredients: ['Organic Heritage Comice Pears', 'Local Wild Mountain Honey Comb', 'Kentucky Small-Batch Aged Bourbon Wood Sweetness', 'Warm Organic Gingerbread Crisps', 'Hand-Churned Whey Ice Cream'],
      sourcing: 'Sourced from organic micro-orchards located near Devon.',
      chemistry: 'Pear slowly simmered inside vintage copper cauldrons with sweet bourbon syrup and star anise.',
      allergens: ['Dairy (Ice Cream)', 'Gluten (Gingerbread - GF options available)'],
      wineRecommendation: 'Vintage Tokaji Aszú (Hungary) — deep amber dessert elixir with outstanding sweet acidity.'
    }
  };

  const itemLower = id.toLowerCase();
  return details[itemLower] || {
    ingredients: ['Seasalt', 'Butter', 'Freshly foraged organic greens', 'Seasonal mountain herbs'],
    sourcing: 'Locally and ethically sourced from small family-owned farms and sustainable co-ops.',
    chemistry: 'Carefully prepared on our ancient woodfired brick hearth to retain pure element essence.',
    allergens: ['None indicated (Please verify with your tableside host)'],
    wineRecommendation: 'Consult Elena, our somatic guide, for a bespoke vintage accompaniment matching your current plate.'
  };
};

interface MenuSectionProps {}

export default function MenuSection({}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'tasting' | 'prelude' | 'main' | 'dessert' | 'sommelier'>('all');
  const [selectedLabels, setSelectedLabels] = useState<string[]>([]);
  const [customPairingQuery, setCustomPairingQuery] = useState('');
  const [customPairingResult, setCustomPairingResult] = useState<{
    wine: string;
    description: string;
  } | null>(null);

  // Modal target state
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

  const toggleLabel = (label: string) => {
    if (selectedLabels.includes(label)) {
      setSelectedLabels(selectedLabels.filter((l) => l !== label));
    } else {
      setSelectedLabels([...selectedLabels, label]);
    }
  };

  // Automated custom sommelier pairing match logic
  const handleGeneratePairing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPairingQuery) return;

    const lower = customPairingQuery.toLowerCase();
    let wine = '2019 Cabernet Sauvignon Reserve';
    let description = 'To balance the rich umami heat, we suggest a full-bodied red with structured tannins and hints of cedar.';

    if (lower.includes('scallop') || lower.includes('halibut') || lower.includes('fish') || lower.includes('seafood') || lower.includes('ocean')) {
      wine = '2021 Chablis Grand Cru "Les Clos"';
      description = 'Its precise flinty minerality and bright citrus peel tension perfectly frame delicate white flesh or buttery ocean delicacies.';
    } else if (lower.includes('duck') || lower.includes('venison') || lower.includes('steak') || lower.includes('beef') || lower.includes('meat')) {
      wine = '2016 Brunello di Montalcino DOCG';
      description = 'Bold dark cherry notes, wild dry leather, and refined oak smoke match the woodfired intensity of the hearth beautifully.';
    } else if (lower.includes('chocolate') || lower.includes('cacao') || lower.includes('dessert') || lower.includes('sweet')) {
      wine = '10-Year Tawny Port Aged Reserve';
      description = 'Toasted hazelnut scents and rich raisin density highlight roasted bitter cocoa notes without overpowering the palate.';
    } else if (lower.includes('truffle') || lower.includes('mushroom') || lower.includes('vegetarian')) {
      wine = '2018 Gevrey-Chambertin Burgundy Pinot Noir';
      description = 'Earthy forest-floor leaves and damp soil undertones create an extraordinary synchronous experience with the wild fungi.';
    }

    setCustomPairingResult({ wine, description });
  };

  // Filter items based on category and current labels
  const filterMenu = (category: string) => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      if (category !== 'all' && item.category !== category) return false;
      // Labels match (if selected)
      if (selectedLabels.length > 0) {
        return selectedLabels.every((lbl) => item.labels?.includes(lbl));
      }
      return true;
    });
  };

  return (
    <div id="menu-page" className="w-full bg-charcoal min-h-screen pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Branding */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <span className="font-mono text-[10px] tracking-[0.4em] text-gold uppercase block mb-3">EMBER & IVY SENSE MAPS</span>
          <h1 className="font-serif text-4xl sm:text-6xl text-ivory tracking-tight mb-4">The Seasonal Harvest</h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-4"></div>
          <p className="font-sans text-xs sm:text-sm font-light text-ivory/70 max-w-2xl mx-auto leading-relaxed uppercase tracking-widest">
            A celebration of micro-seasons. Each element is either kissed by flame or rested in our curing vault.
          </p>
        </div>

        {/* Filter Navigation Panel */}
        <div className="flex flex-col items-center space-y-6 mb-12">
          {/* Main category tabs */}
          <div className="flex flex-wrap justify-center gap-2 border-b border-white/5 pb-4 w-full">
            {[
              { id: 'all', label: 'ALL SELECTIONS' },
              { id: 'tasting', label: 'SIGNATURE TASTING' },
              { id: 'prelude', label: 'PRELUDES (STARTERS)' },
              { id: 'main', label: 'HEARTH MAINS' },
              { id: 'dessert', label: 'FINALES (DESSERTS)' },
              { id: 'sommelier', label: 'SOMMELIER CELLAR' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id as any);
                }}
                className={`py-2 px-5 text-[10px] md:text-xs font-mono tracking-widest transition-all duration-300 relative border cursor-pointer ${
                  activeCategory === cat.id
                    ? 'border-gold text-gold bg-gold/5'
                    : 'border-transparent text-ivory/60 hover:text-ivory hover:border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Lifestyle indicator filter toggles (if appropriate for current category selection) */}
          {activeCategory !== 'sommelier' && (
            <div className="flex items-center gap-3 flex-wrap justify-center">
              <span className="font-mono text-[9px] text-ivory/40 tracking-wider uppercase mr-2">Highlight Dietary:</span>
              {[
                { id: 'VG', label: 'Vegetarian' },
                { id: 'GF', label: 'Gluten-Free' },
                { id: 'DF', label: 'Dairy-Free' }
              ].map((lbl) => {
                const isActive = selectedLabels.includes(lbl.id);
                return (
                  <button
                    key={lbl.id}
                    onClick={() => toggleLabel(lbl.id)}
                    className={`inline-flex items-center space-x-1.5 px-3 py-1 font-mono text-[9px] tracking-wider uppercase border transition-all duration-300 cursor-pointer ${
                      isActive 
                        ? 'border-gold text-gold bg-gold/5 font-semibold' 
                        : 'border-white/5 text-ivory/50 hover:border-white/20'
                    }`}
                  >
                    {isActive ? <Check className="w-3 h-3" /> : <Leaf className="w-3 h-3 opacity-60" />}
                    <span>{lbl.label}</span>
                  </button>
                );
              })}
              {selectedLabels.length > 0 && (
                <button
                  onClick={() => {
                    setSelectedLabels([]);
                  }}
                  className="font-mono text-[9px] text-gold/60 underline hover:text-gold uppercase cursor-pointer"
                >
                  Clear Selection
                </button>
              )}
            </div>
          )}
        </div>

        {/* 1. TASTING JOURNEY SECTION (renders if active category is 'all' or 'tasting') */}
        {(activeCategory === 'all' || activeCategory === 'tasting') && (
          <div className="mb-20 animate-fade-in">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[1px] bg-gold/25 flex-grow"></div>
              <h2 className="font-serif italic text-2xl text-gold pb-1 tracking-wider">The Four-Act Tasting Expedition</h2>
              <div className="h-[1px] bg-gold/25 flex-grow"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {TASTING_COURSES.map((course) => (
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
                  className="bg-charcoal-light border border-ivory/5 hover:border-gold/30 p-0 flex flex-col sm:flex-row relative group overflow-hidden rounded-none transition-all duration-500 text-left cursor-pointer hover:border-gold/25 active:scale-[0.995]"
                >
                  {/* Left Column: Visual Image Placeholder */}
                  {course.imageUrl && (
                    <div className="w-full sm:w-5/12 h-44 sm:h-auto overflow-hidden relative shrink-0 border-r border-black/15">
                      <img 
                        src={course.imageUrl} 
                        alt={course.title}
                        className="w-full h-full object-cover grayscale-[20%] opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1s] ease-out"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-charcoal via-transparent to-transparent sm:from-transparent sm:to-charcoal/30"></div>
                      <div className="absolute top-4 left-4 z-10">
                        <span className="font-mono text-[8px] tracking-widest bg-[#0F0F0F]/95 border border-gold/40 text-gold px-2 py-0.5 uppercase">{course.badge}</span>
                      </div>
                    </div>
                  )}

                  {/* Right Column: Descriptions Content */}
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <span className="font-mono text-[9px] tracking-widest text-gold/75 font-light block mb-2">{course.act}</span>
                      <h3 className="font-serif text-lg sm:text-xl font-light italic text-white mb-2.5 group-hover:text-gold transition-colors">
                        {course.title}
                      </h3>
                      <p className="font-sans text-xs text-ivory/70 leading-relaxed font-light">
                        {course.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-ivory/5 flex flex-wrap gap-2 items-center justify-between">
                      <span className="font-mono text-[8.5px] tracking-widest text-gold/50 group-hover:text-gold uppercase underline transition-colors leading-none font-medium">PLATE PROFILE [+]</span>
                      <div className="flex gap-1 shrink-0">
                        {course.labels?.map((lbl) => (
                          <span key={lbl} className="font-sans text-[8px] bg-[#0F0F0F] px-2 py-0.5 text-gold/70 border border-ivory/5 leading-none">
                            {lbl}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-[#141414] border border-gold/20 p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-none">
              <div>
                <h4 className="font-serif italic text-lg text-gold mb-1 font-light">Initiate Tasting Pairing Upgrade</h4>
                <p className="text-xs text-ivory/60 max-w-xl font-light text-left">
                  Enhance each act with a hand-selected organic wine pairing from our cellar. Standard pairing is matched by notes. Grand Cru matches from historic premium vineyards.
                </p>
              </div>
              <div className="text-right flex flex-col sm:items-end w-full sm:w-auto">
                <span className="font-sans text-xs text-gold uppercase tracking-widest mb-2">ADD £95 / £165 per seat</span>
                <span className="font-sans text-[9px] text-ivory/40 uppercase tracking-wider">Alcohol-free pairing also available (£65)</span>
              </div>
            </div>
          </div>
        )}

        {/* 2. A LA CARTE SECTIONS (preludes, mains, desserts) */}
        {activeCategory !== 'tasting' && activeCategory !== 'sommelier' && (
          <div className="space-y-16 animate-fade-in">
            {/* Preludes (Starters) */}
            {(activeCategory === 'all' || activeCategory === 'prelude') && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="font-mono text-xs text-gold/60 font-bold uppercase">PRELUDES</span>
                  <div className="h-[1px] bg-white/10 flex-grow"></div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {filterMenu('prelude').map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => setSelectedDetailItem({
                        id: item.id,
                        name: item.name,
                        description: item.description,
                        price: item.price,
                        category: item.category,
                        imageUrl: item.imageUrl,
                        labels: item.labels
                      })}
                      className="group bg-charcoal-light border border-ivory/5 hover:border-gold/35 p-4 sm:p-5 flex flex-col sm:flex-row gap-5 transition-all duration-500 rounded-none relative overflow-hidden text-left cursor-pointer hover:scale-[1.005] active:scale-[0.995]"
                    >
                      {/* Image Thumbnail Placeholder */}
                      {item.imageUrl && (
                        <div className="w-full sm:w-28 h-40 sm:h-28 shrink-0 overflow-hidden relative border border-ivory/5 bg-black">
                          <img 
                            src={item.imageUrl} 
                            alt={item.name}
                            className="w-full h-full object-cover grayscale-[30%] opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1s] ease-out"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent"></div>
                        </div>
                      )}
                      
                      {/* Descriptors */}
                      <div className="flex flex-col justify-between flex-grow w-full">
                        <div>
                          <div className="flex justify-between items-baseline mb-1.5">
                            <h3 className="font-serif text-lg text-ivory group-hover:text-gold transition-colors font-semibold leading-tight">
                              {item.name}
                            </h3>
                            <span className="font-mono text-sm text-gold ml-2 shrink-0">£{item.price}</span>
                          </div>
                          <p className="font-sans text-xs text-ivory/70 font-light mb-4 leading-relaxed line-clamp-2">
                            {item.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-ivory/5 w-full">
                          <div className="flex gap-1">
                            {item.labels?.map((lbl) => (
                              <span key={lbl} className="font-mono text-[8px] tracking-wider bg-[#0F0F0F] border border-ivory/5 text-ivory/50 px-2 py-0.5 uppercase mb-0">
                                {lbl}
                              </span>
                            ))}
                          </div>
                          <span className="font-mono text-[8.5px] tracking-wider text-gold/40 group-hover:text-gold uppercase underline transition-colors">
                            PROFILE [+]
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {filterMenu('prelude').length === 0 && (
                    <p className="font-mono text-xs text-ivory/40 italic text-left">No prelude items fit your selected dietary criteria.</p>
                  )}
                </div>
              </div>
            )}

            {/* Hearth Mains */}
            {(activeCategory === 'all' || activeCategory === 'main') && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="font-mono text-xs text-gold/60 font-bold uppercase">HEARTH MAINS</span>
                  <div className="h-[1px] bg-white/10 flex-grow"></div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {filterMenu('main').map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => setSelectedDetailItem({
                        id: item.id,
                        name: item.name,
                        description: item.description,
                        price: item.price,
                        category: item.category,
                        imageUrl: item.imageUrl,
                        labels: item.labels
                      })}
                      className="group bg-charcoal-light border border-ivory/5 hover:border-gold/35 p-4 sm:p-5 flex flex-col sm:flex-row gap-5 transition-all duration-500 rounded-none relative overflow-hidden text-left cursor-pointer hover:scale-[1.005] active:scale-[0.995]"
                    >
                      {/* Image Thumbnail Placeholder */}
                      {item.imageUrl && (
                        <div className="w-full sm:w-28 h-40 sm:h-28 shrink-0 overflow-hidden relative border border-ivory/5 bg-black">
                          <img 
                            src={item.imageUrl} 
                            alt={item.name}
                            className="w-full h-full object-cover grayscale-[30%] opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1s] ease-out"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent"></div>
                        </div>
                      )}
                      
                      {/* Descriptors */}
                      <div className="flex flex-col justify-between flex-grow w-full">
                        <div>
                          <div className="flex justify-between items-baseline mb-1.5">
                            <h3 className="font-serif text-lg text-ivory group-hover:text-gold transition-colors font-semibold leading-tight">
                              {item.name}
                            </h3>
                            <span className="font-mono text-sm text-gold ml-2 shrink-0">£{item.price}</span>
                          </div>
                          <p className="font-sans text-xs text-ivory/70 font-light mb-4 leading-relaxed line-clamp-2">
                            {item.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-ivory/5 w-full">
                          <div className="flex gap-1">
                            {item.labels?.map((lbl) => (
                              <span key={lbl} className="font-mono text-[8px] tracking-wider bg-[#0F0F0F] border border-ivory/5 text-ivory/50 px-2 py-0.5 uppercase mb-0">
                                {lbl}
                              </span>
                            ))}
                          </div>
                          <span className="font-mono text-[8.5px] tracking-wider text-gold/40 group-hover:text-gold uppercase underline transition-colors">
                            PROFILE [+]
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {filterMenu('main').length === 0 && (
                    <p className="font-mono text-xs text-ivory/40 italic text-left">No main items fit your selected dietary criteria.</p>
                  )}
                </div>
              </div>
            )}

            {/* Finales (Desserts) */}
            {(activeCategory === 'all' || activeCategory === 'dessert') && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="font-mono text-xs text-gold/60 font-bold uppercase">FINALES</span>
                  <div className="h-[1px] bg-white/10 flex-grow"></div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {filterMenu('dessert').map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => setSelectedDetailItem({
                        id: item.id,
                        name: item.name,
                        description: item.description,
                        price: item.price,
                        category: item.category,
                        imageUrl: item.imageUrl,
                        labels: item.labels
                      })}
                      className="group bg-charcoal-light border border-ivory/5 hover:border-gold/35 p-4 sm:p-5 flex flex-col sm:flex-row gap-5 transition-all duration-500 rounded-none relative overflow-hidden text-left cursor-pointer hover:scale-[1.005] active:scale-[0.995]"
                    >
                      {/* Image Thumbnail Placeholder */}
                      {item.imageUrl && (
                        <div className="w-full sm:w-28 h-40 sm:h-28 shrink-0 overflow-hidden relative border border-ivory/5 bg-black">
                          <img 
                            src={item.imageUrl} 
                            alt={item.name}
                            className="w-full h-full object-cover grayscale-[30%] opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1s] ease-out"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent"></div>
                        </div>
                      )}
                      
                      {/* Descriptors */}
                      <div className="flex flex-col justify-between flex-grow w-full">
                        <div>
                          <div className="flex justify-between items-baseline mb-1.5">
                            <h3 className="font-serif text-lg text-ivory group-hover:text-gold transition-colors font-semibold leading-tight">
                              {item.name}
                            </h3>
                            <span className="font-mono text-sm text-gold ml-2 shrink-0">£{item.price}</span>
                          </div>
                          <p className="font-sans text-xs text-ivory/70 font-light mb-4 leading-relaxed line-clamp-2">
                            {item.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-ivory/5 w-full">
                          <div className="flex gap-1">
                            {item.labels?.map((lbl) => (
                              <span key={lbl} className="font-mono text-[8px] tracking-wider bg-[#0F0F0F] border border-ivory/5 text-ivory/50 px-2 py-0.5 uppercase mb-0">
                                {lbl}
                              </span>
                            ))}
                          </div>
                          <span className="font-mono text-[8.5px] tracking-wider text-gold/40 group-hover:text-gold uppercase underline transition-colors">
                            PROFILE [+]
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {filterMenu('dessert').length === 0 && (
                    <p className="font-mono text-xs text-ivory/40 italic text-left">No dessert items fit your selected dietary criteria.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. SOMMELIER CELLAR SECTION (renders if active category is 'all' or 'sommelier') */}
        {(activeCategory === 'all' || activeCategory === 'sommelier') && (
          <div className="mt-20 animate-fade-in">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[1px] bg-gold/25 flex-grow"></div>
              <h2 className="font-serif italic text-2xl text-gold pb-1 tracking-wider flex items-center gap-2">
                <Wine className="w-5 h-5 text-gold" />
                The Sommelier Wine Pairing
              </h2>
              <div className="h-[1px] bg-gold/25 flex-grow"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {WINE_PAIRINGS.map((p, idx) => (
                <div 
                  key={idx}
                  className="bg-charcoal-light border border-ivory/5 p-8 hover:border-gold/30 transition-colors duration-300 rounded-none relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 font-mono text-[45px] text-white/5 pointer-events-none select-none font-bold">0{idx + 1}</div>
                  <h3 className="font-serif text-xl font-light italic text-ivory mb-2">{p.name}</h3>
                  <span className="font-mono text-xs text-gold font-light block mb-4">£{p.price} per individual guest</span>
                  <p className="font-sans text-xs sm:text-sm text-ivory/70 leading-relaxed mb-6 font-light font-sans">
                    {p.description}
                  </p>
                  <div className="space-y-3">
                    <span className="font-sans text-[9px] text-gold/60 uppercase tracking-widest block font-light">SIGNATURE CHAMPION FLIGHT NOTES:</span>
                    {p.notes.map((n, nIdx) => (
                      <p key={nIdx} className="font-sans text-xs text-ivory/70 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold/50 mt-1.5 shrink-0"></span>
                        <span className="font-light">{n}</span>
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Sommelier Recommender Widget (Editorial Style) */}
            <div className="mt-12 bg-charcoal-light border border-ivory/5 p-8 md:p-10 relative overflow-hidden rounded-none">
              <div className="flex items-center space-x-3 mb-4">
                <GlassWater className="w-4 h-4 text-gold" />
                <span className="font-sans text-[10px] tracking-widest text-gold uppercase font-light">SOMMELIER SYSTEM MATCH</span>
              </div>
              
              <h3 className="font-serif italic text-xl sm:text-2xl text-ivory mb-2 font-light">
                Looking for a custom pairing match?
              </h3>
              <p className="font-sans text-xs sm:text-sm text-ivory/60 max-w-2xl mb-6 font-light">
                Type an ingredient or dish profile you adore (such as *halibut*, *steak*, *truffle*, or *venison*), and our sommelier database will recommend a vintage.
              </p>

              <form onSubmit={handleGeneratePairing} className="flex flex-col sm:flex-row gap-3 max-w-xl">
                <input
                  type="text"
                  value={customPairingQuery}
                  onChange={(e) => setCustomPairingQuery(e.target.value)}
                  placeholder="e.g. Seared duck with berries"
                  className="bg-charcoal text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none flex-grow"
                />
                <button
                  type="submit"
                  className="bg-gold hover:bg-ivory text-charcoal font-bold text-[10px] tracking-[0.2em] px-6 py-3.5 uppercase transition-colors rounded-none whitespace-nowrap cursor-pointer"
                >
                  Pair Instantly
                </button>
              </form>

              {customPairingResult && (
                <div id="pairing-response" className="mt-6 p-4 bg-[#0F0F0F] border border-ivory/5 rounded-none animate-fade-in">
                  <p className="font-sans text-[8px] tracking-[0.2em] text-gold uppercase mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-gold" style={{ strokeWidth: '1px' }} /> MATCHED SELECTION FOUND!
                  </p>
                  <h4 className="font-serif italic text-md text-ivory font-light mb-1">{customPairingResult.wine}</h4>
                  <p className="font-sans text-xs text-ivory/60 font-light leading-relaxed">{customPairingResult.description}</p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* Dietary Legend (Fine typography) */}
        <div id="dietary-legend" className="mt-16 pt-8 border-t border-white/5 text-center text-ivory/40 space-y-2">
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-mono uppercase tracking-wider">
            <span>[VG] Vegetarian</span>
            <span>[GF] Gluten-Free</span>
            <span>[DF] Dairy-Free</span>
            <span>[NF] Nut-Free</span>
          </div>
          <p className="text-[9px] font-sans italic max-w-lg mx-auto font-light leading-relaxed">
            * Please inform your concierge of any severe anaphylactic food allergies. We maintain an open wood hearth that handles broad cross-contaminates meticulously.
          </p>
        </div>

      </div>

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
                <div className="w-full md:w-5/12 h-64 md:h-auto overflow-hidden relative shrink-0 bg-black border-r border-gold/10">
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
                  <div className="absolute bottom-6 left-6 pr-6 z-10 text-left">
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
                        Return to Menu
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
