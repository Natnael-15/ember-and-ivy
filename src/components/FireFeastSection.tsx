import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, Sparkles, Check, ShieldCheck, Star, Mail, Phone, User } from 'lucide-react';
import ignitingImage from '@/assets/igniting.jpeg';

interface FireFeastSectionProps {
  setCurrentView: (view: string) => void;
}

export default function FireFeastSection({ setCurrentView }: FireFeastSectionProps) {
  const [feastData, setFeastData] = useState({
    partySize: 2,
    date: '2026-06-21',
    session: 'twilight',
    pairing: 'standard',
    name: '',
    email: '',
    phone: '',
    notes: '',
    seatType: 'hearth'
  });

  const [isFeastBooked, setIsFeastBooked] = useState(false);
  const [feastRefCode, setFeastRefCode] = useState('');

  const handleFeastBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feastData.name || !feastData.email || !feastData.phone) {
      alert('Kindly supply your Name, Email, and Phone number to register for this exclusive feast.');
      return;
    }
    const code = `FF-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setFeastRefCode(code);
    setIsFeastBooked(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="fire-feast-root" className="w-full min-h-screen bg-charcoal text-ivory py-24 px-6 md:px-12 relative overflow-hidden flex flex-col items-center">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-3xl rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-deepgreen/10 blur-3xl rounded-full pointer-events-none z-0"></div>

      <div className="max-w-7xl w-full z-10 flex flex-col space-y-8">
        
        {/* Navigation & Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setCurrentView('home')}
              className="p-3 border border-white/10 hover:border-gold hover:text-gold transition-all duration-300 rounded-none cursor-pointer flex items-center justify-center bg-charcoal-light/30 backdrop-blur-md"
              title="Return to main page"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
                <span className="font-mono text-[9px] text-gold tracking-widest uppercase font-bold">LIMITED SOLSTICE SOLITARY SERIES</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-light italic tracking-tight">
                Midsummer Fire Feast
              </h1>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-left font-mono text-[9px] text-ivory/50 uppercase tracking-widest hidden sm:block">
              <span className="text-gold">Status:</span> Seat Registration Open
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-4">
          
          {/* Guide & Booking policy details (Left Column) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Immersive Image Block */}
            <div className="border border-white/5 relative group overflow-hidden rounded-none bg-charcoal-light">
              <img 
                src={ignitingImage} 
                alt="Flint fire spark in brick hearth" 
                className="w-full h-48 object-cover filter brightness-[0.7] group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <span className="font-mono text-[8px] text-gold tracking-widest uppercase">Act I — Igniting the solstices</span>
                <span className="font-serif italic text-[11px] text-white/80">Solstice Solitary Hearth</span>
              </div>
            </div>

            {/* General Policy */}
            <div className="bg-[#141414] border border-gold/15 p-8 relative overflow-hidden rounded-none">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 blur-xl pointer-events-none"></div>
              
              <h3 className="font-serif italic text-xl tracking-wide text-white font-light mb-4">The Progressive Fire Journey</h3>
              <p className="font-sans text-xs text-ivory/70 leading-relaxed font-light mb-4 text-justify">
                A high-intensity progressive 6-course dining experience held strictly on select Sundays during the midsummer solstice period. Our dishes focus on sweet cherrywood combustion, charcoal slow-roasts, and fresh regional stone fruits.
              </p>
              
              <ul className="space-y-4 font-sans text-xs text-ivory/70 leading-relaxed font-light">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 bg-gold mt-2 shrink-0"></span>
                  <span><strong>Solstice Admission:</strong> Included in the ticket is our bespoke 6-course Tasting menu. Cellar pairings can be pre-arranged or selected live.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 bg-gold mt-2 shrink-0"></span>
                  <span><strong>Timings:</strong> Sittings are held in two sessions: Afternoon (12:00 – 15:30) and Twilight (17:30 – 21:30). Sittings are strictly prompt.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 bg-gold mt-2 shrink-0"></span>
                  <span><strong>Grace Period:</strong> We hold tables for a maximum of 15 minutes. Late arrivals may forfeit seating due to cooking syncs.</span>
                </li>
              </ul>
            </div>

            {/* Event quote detail */}
            <div className="border border-white/5 p-8 flex flex-col justify-between h-[230px] bg-[#141414]/30 backdrop-blur-md relative rounded-none">
              <span className="font-sans text-[8px] text-ivory/40 uppercase tracking-widest block mb-2">GASTRONOMY OUTLINE</span>
              <p className="font-serif italic text-sm text-ivory/80 leading-relaxed">
                “The feast utilizes raw live-coal embers to sear local venison and compress wild summer botanicals. A somatic, sensory journey that bridges heavy woods and fresh summer air.”
              </p>
              <div className="flex items-center gap-2 pt-4 border-t border-ivory/5 text-[9px] font-mono text-gold uppercase tracking-wider">
                <Star className="w-3.5 h-3.5 text-gold" style={{ strokeWidth: '1.5px' }} />
                <span>Limited Seat Allocation Network 2026</span>
              </div>
            </div>

          </div>

          {/* Interactive Booking Form / Success Receipt (Right Column) */}
          <div className="lg:col-span-7 bg-[#141414] border border-gold/15 p-8 md:p-10 rounded-none relative">
            {!isFeastBooked ? (
              <form onSubmit={handleFeastBookingSubmit} className="space-y-6">
                <div className="border-b border-ivory/5 pb-2">
                  <p className="font-sans text-[10px] tracking-widest text-gold uppercase">FEAST REGISTRATION PORTAL</p>
                </div>
                
                {/* Guest Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Guest Name</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        required
                        value={feastData.name}
                        onChange={(e) => setFeastData({...feastData, name: e.target.value})}
                        placeholder="e.g. Vance Miller"
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs pl-10 pr-4 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                      <User className="absolute left-3.5 top-3.5 w-4 h-4 text-ivory/30" />
                    </div>
                  </div>
                  {/* Phone */}
                  <div>
                    <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Phone Number</label>
                    <div className="relative">
                      <input 
                        type="tel" 
                        required
                        value={feastData.phone}
                        onChange={(e) => setFeastData({...feastData, phone: e.target.value})}
                        placeholder="e.g. +44 7911 000"
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs pl-10 pr-4 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                      <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-ivory/30" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div>
                    <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Email Address</label>
                    <div className="relative">
                      <input 
                        type="email" 
                        required
                        value={feastData.email}
                        onChange={(e) => setFeastData({...feastData, email: e.target.value})}
                        placeholder="vance@miller.com"
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs pl-10 pr-4 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                      <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-ivory/30" />
                    </div>
                  </div>
                  {/* Date select */}
                  <div>
                    <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Feast Date</label>
                    <select 
                      value={feastData.date}
                      onChange={(e) => setFeastData({...feastData, date: e.target.value})}
                      className="w-full bg-[#0F0F0F] text-ivory font-mono text-xs px-3 py-3.5 border border-ivory/10 focus:outline-none focus:border-gold rounded-none cursor-pointer"
                    >
                      <option value="2026-06-21" className="bg-charcoal text-white">Sunday, June 21 (Solstice Feast)</option>
                      <option value="2026-06-28" className="bg-charcoal text-white">Sunday, June 28 (Midsummer Harvest)</option>
                      <option value="2026-07-05" className="bg-charcoal text-white">Sunday, July 5 (High Summer Hearth)</option>
                    </select>
                  </div>
                </div>

                {/* Configurations */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Guest Count */}
                  <div>
                    <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Guests Count</label>
                    <select 
                      value={feastData.partySize}
                      onChange={(e) => setFeastData({...feastData, partySize: parseInt(e.target.value)})}
                      className="w-full bg-[#0F0F0F] text-ivory font-mono text-xs px-3 py-3.5 border border-ivory/10 focus:outline-none focus:border-gold rounded-none cursor-pointer"
                    >
                      {[1, 2, 3, 4, 6].map((n) => (
                        <option key={n} value={n} className="bg-charcoal text-white">{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                  {/* Session slot */}
                  <div>
                    <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Feast Session</label>
                    <select 
                      value={feastData.session}
                      onChange={(e) => setFeastData({...feastData, session: e.target.value})}
                      className="w-full bg-[#0F0F0F] text-ivory font-mono text-xs px-3 py-3.5 border border-ivory/10 focus:outline-none focus:border-gold rounded-none cursor-pointer"
                    >
                      <option value="afternoon" className="bg-charcoal text-white">Afternoon (12:00)</option>
                      <option value="twilight" className="bg-charcoal text-white">Twilight (17:30)</option>
                    </select>
                  </div>
                  {/* Wine Pairing preset */}
                  <div>
                    <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Wine Pairing Add-on</label>
                    <select 
                      value={feastData.pairing}
                      onChange={(e) => setFeastData({...feastData, pairing: e.target.value})}
                      className="w-full bg-[#0F0F0F] text-ivory font-mono text-xs px-3 py-3.5 border border-ivory/10 focus:outline-none focus:border-gold rounded-none cursor-pointer"
                    >
                      <option value="none" className="bg-charcoal text-white">None (Dry/A la Carte)</option>
                      <option value="standard" className="bg-charcoal text-white">Sommelier Standard (+£95)</option>
                      <option value="reserve" className="bg-charcoal text-white">Grand Cru Reserve (+£165)</option>
                    </select>
                  </div>
                </div>

                {/* Seat allocation preference */}
                <div>
                  <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Feast Chamber Allocation</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { id: 'hearth', name: 'THE CRUCIBLE HEARTH COUNTER', desc: 'Direct view of chef sears' },
                      { id: 'alcove', name: 'MIDSUMMER IVY TERRACE', desc: 'Airy table in our heated garden' }
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setFeastData({...feastData, seatType: s.id})}
                        className={`p-4 text-left border transition-all duration-300 flex flex-col justify-between rounded-none min-h-[85px] cursor-pointer ${
                          feastData.seatType === s.id
                            ? 'border-gold bg-[#0F0F0F] text-gold'
                            : 'border-ivory/10 hover:border-ivory/20 text-ivory/70 hover:text-white'
                        }`}
                      >
                        <span className="font-sans text-[9px] tracking-widest font-bold uppercase block">{s.name}</span>
                        <span className="text-[9px] text-ivory/40 font-light mt-1">{s.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Special notes */}
                <div>
                  <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Dietary Notes & Special Requests</label>
                  <textarea 
                    rows={3}
                    value={feastData.notes}
                    onChange={(e) => setFeastData({...feastData, notes: e.target.value})}
                    placeholder="Specify allergies, vegan menu options, or other requirements..."
                    className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-[#CBB26A] focus:border-gold rounded-none"
                  ></textarea>
                </div>

                {/* Submitting button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-gold hover:bg-ivory text-charcoal font-bold tracking-[0.25em] text-[11px] py-4 uppercase transition-colors rounded-none cursor-pointer"
                  >
                    REQUEST FEAST INVITATION
                  </button>
                </div>

              </form>
            ) : (
              /* Booked Success state (receipt card) */
              <div id="booking-success-card" className="space-y-6 text-center py-6 animate-fade-in rounded-none">
                <div className="w-12 h-12 rounded-none bg-gold/10 border border-gold/45 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6 text-gold" style={{ strokeWidth: '1.5px' }} />
                </div>
                
                <span className="font-sans text-[9px] tracking-[0.3em] text-gold uppercase block">INVITATION APPROVED & CONFIRMED</span>
                <h3 className="font-serif text-3xl font-light text-white italic">Seat Reserved</h3>
                
                <p className="font-sans text-xs text-ivory/60 max-w-md mx-auto leading-relaxed">
                  Pleasure hosting you for the Feast, <strong>{feastData.name}</strong>. A digital ledger verification link and event details map has been dispatched to your email <span className="text-gold underline">{feastData.email}</span>.
                </p>

                {/* The Luxury Boarding Ticket */}
                <div className="bg-[#0A0A0A] border border-gold/20 p-8 max-w-md mx-auto space-y-6 rounded-none relative shadow-2xl">
                  {/* Decorative Ticket Cuts */}
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-charcoal rounded-full border-r border-gold/20"></div>
                  <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-charcoal rounded-full border-l border-gold/20"></div>
                  
                  <div className="border-b border-gold/10 pb-4">
                    <span className="font-serif italic text-lg text-white font-medium tracking-wider">EMBER & IVY</span>
                    <p className="font-mono text-[8px] text-gold tracking-[0.4em] uppercase mt-1">HEARTH CHAMBER . LONDON</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/40">Guest Card:</span>
                      <span className="text-white uppercase font-semibold">{feastData.name}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/40">Feast Reference:</span>
                      <span className="text-gold font-bold tracking-wider">{feastRefCode}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/40">Party Size:</span>
                      <span className="text-ivory">{feastData.partySize} Seated Guest(s)</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/40">Chamber:</span>
                      <span className="text-gold uppercase font-bold">{feastData.seatType === 'hearth' ? 'Crucible Hearth Counter' : 'Midsummer Ivy Terrace'}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/40">Date & Session:</span>
                      <span className="text-ivory">{feastData.date} @ {feastData.session === 'afternoon' ? 'Afternoon (12:00)' : 'Twilight (17:30)'}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/40">Wine Pairing:</span>
                      <span className="text-gold uppercase font-bold">
                        {feastData.pairing === 'none' ? 'A La Carte' : feastData.pairing === 'standard' ? 'Sommelier Standard' : 'Grand Cru Reserve'}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-dashed border-gold/10 pt-4 flex items-center justify-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-gold" />
                    <span className="font-mono text-[8px] text-ivory/50 uppercase tracking-widest">AUTHENTICATED SEAT VOUCHER</span>
                  </div>
                </div>

                <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button
                    onClick={() => {
                      setIsFeastBooked(false);
                      setFeastData({
                        partySize: 2,
                        date: '2026-06-21',
                        session: 'twilight',
                        pairing: 'standard',
                        name: '',
                        email: '',
                        phone: '',
                        notes: '',
                        seatType: 'hearth'
                      });
                    }}
                    className="text-xs font-sans text-gold hover:text-white transition-colors border-b border-gold hover:border-white uppercase tracking-[0.15em] pb-1 cursor-pointer"
                  >
                    Book Another Seating
                  </button>
                  <button
                    onClick={() => setCurrentView('home')}
                    className="text-xs font-sans text-ivory/50 hover:text-white transition-colors uppercase tracking-[0.15em] cursor-pointer"
                  >
                    Return to Experience
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
