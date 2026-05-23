import React, { useState, useEffect } from 'react';
import { Calendar, User, Clock, Star, Gift, Compass, ShieldCheck, Mail, Sparkles, Check, Phone } from 'lucide-react';
import { Reservation, PrivateDiningInquiry } from '../types';

interface ReservationsSectionProps {
  initialTab?: 'main-dining' | 'private-events' | 'fire-feast';
}

export default function ReservationsSection({ initialTab = 'main-dining' }: ReservationsSectionProps) {
  // Main Dining State
  const [resData, setResData] = useState<Partial<Reservation>>({
    partySize: 2,
    date: '',
    time: '19:30',
    occasion: 'None',
    name: '',
    email: '',
    phone: '',
    notes: '',
    tableType: 'dining-room'
  });
  
  const [isBooked, setIsBooked] = useState(false);
  const [refCode, setRefCode] = useState('');

  // Private Events State
  const [inquiry, setInquiry] = useState<PrivateDiningInquiry>({
    name: '',
    email: '',
    phone: '',
    guests: 15,
    preferredDate: '',
    timeOfDay: 'dinner',
    occasion: 'Corporate Dinner',
    notes: '',
    submitted: false
  });

  // Midsummer Fire Feast State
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

  const [activeTab, setActiveTab] = useState<'main-dining' | 'private-events' | 'fire-feast'>(initialTab);

  // Sync activeTab when initialTab changes
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const handleFeastBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feastData.name || !feastData.email || !feastData.phone) {
      alert('Kindly supply your Name, Email, and Phone number to register for this exclusive feast.');
      return;
    }
    const code = `FF-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setFeastRefCode(code);
    setIsFeastBooked(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate simple required fields manually
    if (!resData.name || !resData.email || !resData.phone || !resData.date) {
      alert('Kindly supply your Name, Email, Phone number, and Preferred Date to complete this reservation.');
      return;
    }

    // Generate deluxe reference number
    const code = `EI-${Math.floor(1000 + Math.random() * 9000)}-${resData.date.replace(/-/g, '').slice(4)}`;
    setRefCode(code);
    setIsBooked(true);
  };

  const handlePrivateInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inquiry.name || !inquiry.email || !inquiry.phone) {
      alert('Kindly provide your primary contact information (Name, Email, and Phone) so our private events director can connect.');
      return;
    }

    setInquiry({
      ...inquiry,
      submitted: true
    });
  };

  return (
    <div id="reservations-page" className="w-full bg-charcoal min-h-screen pt-24 pb-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        {/* Page title */}
        <div className="text-center max-w-3xl mx-auto mb-12 animate-fade-in">
          <span className="font-mono text-[10px] tracking-[0.4em] text-gold uppercase block mb-3">SECURE SEATING</span>
          <h1 className="font-serif text-4xl sm:text-6xl text-ivory tracking-tight mb-4">Table Expeditions</h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-4"></div>
          <p className="font-sans text-xs sm:text-sm font-light text-ivory/70 select-none uppercase tracking-widest leading-relaxed">
            Due to our micro-seasonal foraging rhythm, reservations open strictly sixty days in advance.
          </p>
        </div>

        {/* Tab switcher: Dining vs Fire Feast vs Private Events */}
        <div className="flex justify-center mb-12 max-w-lg mx-auto">
          <div className="bg-charcoal-light p-1 border border-ivory/5 w-full grid grid-cols-3 rounded-none">
            <button
              onClick={() => setActiveTab('main-dining')}
              className={`py-2.5 text-[10px] sm:text-xs font-sans tracking-widest transition-colors cursor-pointer rounded-none ${
                activeTab === 'main-dining' 
                  ? 'bg-gold text-charcoal font-bold' 
                  : 'text-ivory/50 hover:text-ivory'
              }`}
            >
              MAIN DINING
            </button>
            <button
              onClick={() => setActiveTab('fire-feast')}
              className={`py-2.5 text-[10px] sm:text-xs font-sans tracking-widest transition-colors cursor-pointer rounded-none ${
                activeTab === 'fire-feast' 
                  ? 'bg-gold text-charcoal font-bold' 
                  : 'text-ivory/50 hover:text-ivory'
              }`}
            >
              MIDSUMMER FEAST
            </button>
            <button
              onClick={() => setActiveTab('private-events')}
              className={`py-2.5 text-[10px] sm:text-xs font-sans tracking-widest transition-colors cursor-pointer rounded-none ${
                activeTab === 'private-events' 
                  ? 'bg-gold text-charcoal font-bold' 
                  : 'text-ivory/50 hover:text-ivory'
              }`}
            >
              CHAMBER SALON
            </button>
          </div>
        </div>

        {/* ==================== TAB 1: MAIN DINING RESERVATIONS ==================== */}
        {activeTab === 'main-dining' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start animate-fade-in">
            
            {/* Guide & Booking policy details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-[#141414] border border-ivory/5 p-8 relative overflow-hidden rounded-none">
                <h3 className="font-serif italic text-lg tracking-wide text-gold font-light mb-4">Reservation Policies</h3>
                <ul className="space-y-4 font-sans text-xs text-ivory/70 leading-relaxed font-light">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 bg-gold mt-2 shrink-0 rounded-none"></span>
                    <span><strong>Grace Period:</strong> We strictly hold tables for fifteen minutes maximum. Late arrivals may need to wait or forfeit seating depending on schedule density.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 bg-gold mt-2 shrink-0 rounded-none"></span>
                    <span><strong>The Hearth Experience:</strong> Hearth counter seats face the active open flames. Recommended for adventurous parties of one or two guests.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 bg-gold mt-2 shrink-0 rounded-none"></span>
                    <span><strong>Deposit Protocol:</strong> All bookings require email verification. For groups of six or more, a fully refundable credit voucher is retained.</span>
                  </li>
                </ul>
              </div>

              {/* Special chef recommendation box */}
              <div className="border border-gold/20 p-8 flex flex-col justify-between h-[230px] bg-charcoal-light relative rounded-none">
                {/* Minimal line details */}
                <div className="absolute top-4 left-4 w-8 h-px bg-gold/20"></div>
                <div className="absolute top-4 left-4 h-8 w-px bg-gold/20"></div>
                <span className="font-sans text-[8px] text-gold/60 uppercase tracking-widest block mb-2">CHEF'S PREMIER REQUEST</span>
                <p className="font-serif italic text-sm text-ivory/80 leading-relaxed">
                  “We highly recommend reserving the <strong>Hearth Counter</strong> if you choose the signature Tasting Menu. Watching oak embers cook your duck from five inches away is half the luxury.”
                </p>
                <div className="flex items-center gap-2 pt-4 border-t border-ivory/5 text-[10px] font-sans text-gold uppercase tracking-wider">
                  <Star className="w-3.5 h-3.5 text-gold" style={{ strokeWidth: '1.5px' }} />
                  <span>Ranked Best Counter Experience 2025</span>
                </div>
              </div>
            </div>

            {/* Interactive Seating Form / Success Receipt */}
            <div className="lg:col-span-7 bg-[#141414] border border-ivory/5 p-8 md:p-10 rounded-none">
              {!isBooked ? (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  <p className="font-sans text-[10px] tracking-widest text-gold uppercase border-b border-ivory/5 pb-2">BOOKING INITIATION PORTAL</p>
                  
                  {/* Grid fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Primary Guest Name</label>
                      <input 
                        type="text" 
                        required
                        value={resData.name}
                        onChange={(e) => setResData({...resData, name: e.target.value})}
                        placeholder="e.g. Eleanor Vance"
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                    </div>
                    {/* Phone */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Primary Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        value={resData.phone}
                        onChange={(e) => setResData({...resData, phone: e.target.value})}
                        placeholder="e.g. +44 7911 35293"
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Email */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Concierge Email</label>
                      <input 
                        type="email" 
                        required
                        value={resData.email || ''}
                        onChange={(e) => setResData({...resData, email: e.target.value})}
                        placeholder="eleanor@vance.com"
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                    </div>
                    {/* Date */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Expedition Date</label>
                      <input 
                        type="date" 
                        required
                        value={resData.date}
                        onChange={(e) => setResData({...resData, date: e.target.value})}
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Guest Count */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Guest Count</label>
                      <select 
                        value={resData.partySize}
                        onChange={(e) => setResData({...resData, partySize: parseInt(e.target.value)})}
                        className="w-full bg-[#0F0F0F] text-ivory font-mono text-xs px-3 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n} className="bg-charcoal text-white">{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                    {/* Time Slot */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Time Slot Choice</label>
                      <select 
                        value={resData.time}
                        onChange={(e) => setResData({...resData, time: e.target.value})}
                        className="w-full bg-[#0F0F0F] text-ivory font-mono text-xs px-3 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      >
                        {['17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'].map((t) => (
                          <option key={t} value={t} className="bg-charcoal text-white">{t}</option>
                        ))}
                      </select>
                    </div>
                    {/* Celebration Occasion */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Special Occasion</label>
                      <select 
                        value={resData.occasion}
                        onChange={(e) => setResData({...resData, occasion: e.target.value})}
                        className="w-full bg-[#0F0F0F] text-ivory font-mono text-xs px-3 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      >
                        {['None', 'Anniversary', 'Birthday', 'Tasting Exploration', 'Corporate Event', 'Other Celebration'].map((o) => (
                          <option key={o} value={o} className="bg-charcoal text-white">{o}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Table Selection */}
                  <div>
                    <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Seating Chamber Preference</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { id: 'dining-room', name: 'THE PRIMARY SANCTUARY', desc: 'Chestnut Leather Booths' },
                        { id: 'hearth-counter', name: 'HEARTH COUNTER', desc: 'Direct view of blazing logs' },
                        { id: 'outdoor-terrace', name: 'OUTDOOR HARBOURSIDE', desc: 'Heated Ivy-laced Terrace' }
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setResData({...resData, tableType: t.id as any})}
                          className={`p-3 text-left border transition-all duration-300 flex flex-col justify-between rounded-none min-h-[75px] cursor-pointer ${
                            resData.tableType === t.id
                              ? 'border-gold bg-[#0F0F0F] text-gold'
                              : 'border-ivory/10 hover:border-ivory/20 text-ivory/70 hover:text-white'
                          }`}
                        >
                          <span className="font-sans text-[9px] tracking-widest font-bold uppercase block">{t.name}</span>
                          <span className="text-[9px] text-ivory/40 font-light mt-1">{t.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Special notes */}
                  <div>
                    <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Allergies or Special Concierge Notes</label>
                    <textarea 
                      rows={3}
                      value={resData.notes}
                      onChange={(e) => setResData({...resData, notes: e.target.value})}
                      placeholder="Specify raw fish restrictions, celiac precautions, or surprise flower deliveries..."
                      className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-[#CBB26A] focus:border-gold rounded-none"
                    ></textarea>
                  </div>

                  {/* Submitting button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-gold hover:bg-ivory text-charcoal font-bold tracking-[0.25em] text-[11px] py-4 uppercase transition-colors rounded-none cursor-pointer"
                    >
                      REQUEST VERIFICATION CODE
                    </button>
                  </div>

                </form>
              ) : (
                /* Booked Success state (receipt card) */
                <div id="booking-success-card" className="space-y-6 text-center py-6 animate-fade-in rounded-none">
                  <div className="w-12 h-12 rounded-none bg-gold/10 border border-gold/40 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6 text-gold" style={{ strokeWidth: '1px' }} />
                  </div>
                  
                  <span className="font-sans text-[9px] tracking-[0.3em] text-gold uppercase block">VERIFICATION SUCCESSFUL</span>
                  <h3 className="font-serif text-3xl font-light text-white italic">Seat Retained</h3>
                  
                  <p className="font-sans text-xs text-ivory/60 max-w-md mx-auto leading-relaxed">
                    Pleasure having you, <strong>{resData.name}</strong>. A digital ledger verification link and dietary map has been dispatched to <span className="text-gold underline">{resData.email}</span>.
                  </p>

                  <div className="bg-[#0F0F0F] border border-ivory/5 p-6 max-w-sm mx-auto space-y-3 rounded-none">
                    <p className="font-sans text-[8px] text-ivory/40 uppercase tracking-widest pl-1 border-b border-ivory/5 pb-1.5">Official Guest Card</p>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/50">Ledger Reference:</span>
                      <span className="text-gold font-bold">{refCode}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/50">Party Size Seat:</span>
                      <span className="text-ivory">{resData.partySize} Seated Room</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/50">Chamber:</span>
                      <span className="text-ivory uppercase">{resData.tableType?.replace('-', ' ')}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/50">Date & Clock:</span>
                      <span className="text-ivory">{resData.date} @ {resData.time}</span>
                    </div>
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={() => {
                        setIsBooked(false);
                        setResData({
                          partySize: 2,
                          date: '',
                          time: '19:30',
                          occasion: 'None',
                          name: '',
                          email: '',
                          phone: '',
                          notes: '',
                          tableType: 'dining-room'
                        });
                      }}
                      className="text-xs font-sans text-gold hover:text-ivory border-b border-gold uppercase tracking-[0.15em] pb-1 cursor-pointer"
                    >
                      Book Another Seating
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

        {/* ==================== TAB 2: PRIVATE EVENTS CHAMBER ==================== */}
        {activeTab === 'private-events' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start animate-fade-in">
            
            {/* Guide Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#141414] border border-ivory/5 p-8 rounded-none">
                <span className="font-sans text-[8px] tracking-widest text-gold block mb-2 uppercase">CHAMBER SPECS</span>
                <h3 className="font-serif text-lg text-white mb-4 italic font-light">“The Fallen Ash Chamber”</h3>
                <p className="font-sans text-xs text-ivory/70 leading-relaxed font-light mb-4 text-justify">
                  Our private salon features a magnificent, custom-restored, solid chunk of local fallen ash wood capable of hosting up to twelve distinct seats.
                </p>
                <p className="font-sans text-xs text-ivory/70 leading-relaxed font-light text-justify">
                  Includes full dedicated charcoal hearth cooking, your own master level sommelier for customized cellar access, and complete sound design isolation controls.
                </p>
              </div>

              <div className="bg-charcoal border border-ivory/5 p-6 flex items-start gap-4 rounded-none">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" style={{ strokeWidth: '1px' }} />
                <div>
                  <h4 className="font-sans text-[10px] tracking-widest text-white uppercase mb-1">Direct Concierge Mail</h4>
                  <p className="text-xs text-gold font-mono">events@emberandivy.com</p>
                  <p className="text-[10px] text-ivory/40">Typical response lag time: under 1 hour</p>
                </div>
              </div>
            </div>

            {/* Inquiry form setup */}
            <div className="lg:col-span-7 bg-[#141414] border border-ivory/5 p-8 md:p-10 rounded-none">
              {!inquiry.submitted ? (
                <form onSubmit={handlePrivateInquirySubmit} className="space-y-6">
                  <p className="font-sans text-[10px] tracking-widest text-gold uppercase border-b border-ivory/5 pb-2">PRIVATE DINING REGISTRATION</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-1">Inquirer Name</label>
                      <input 
                        type="text" 
                        required
                        value={inquiry.name}
                        onChange={(e) => setInquiry({...inquiry, name: e.target.value})}
                        placeholder="e.g. Sebastian Finch"
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-1">Inquirer Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={inquiry.email}
                        onChange={(e) => setInquiry({...inquiry, email: e.target.value})}
                        placeholder="sebastian@finchcorp.com"
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-[#CBB26A] focus:border-gold rounded-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-1">Telephone</label>
                      <input 
                        type="tel" 
                        required
                        value={inquiry.phone}
                        onChange={(e) => setInquiry({...inquiry, phone: e.target.value})}
                        placeholder="+44 7112 400"
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-[#CBB26A] focus:border-gold rounded-none"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-1">Preferred Date</label>
                      <input 
                        type="date" 
                        value={inquiry.preferredDate}
                        onChange={(e) => setInquiry({...inquiry, preferredDate: e.target.value})}
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-3 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-1">Direct Guests</label>
                      <input 
                        type="number" 
                        value={inquiry.guests}
                        onChange={(e) => setInquiry({...inquiry, guests: parseInt(e.target.value)})}
                        min={8}
                        max={30}
                        className="w-full bg-[#0F0F0F] text-ivory font-mono text-xs px-3 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-1">Inquiry specifications</label>
                    <textarea 
                      rows={4}
                      value={inquiry.notes}
                      onChange={(e) => setInquiry({...inquiry, notes: e.target.value})}
                      placeholder="Outline any key acoustic needs, custom menu ideas, corporate presentation setups, or sommelier pairings..."
                      className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-[#CBB26A] focus:border-gold rounded-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold hover:bg-ivory text-charcoal font-bold tracking-widest text-[11px] py-4 uppercase transition-colors rounded-none cursor-pointer"
                  >
                    SUBMIT TO EVENTS TEAM
                  </button>
                </form>
              ) : (
                <div className="text-center py-10 animate-fade-in space-y-4 rounded-none">
                  <div className="w-12 h-12 rounded-none bg-gold/10 border border-gold/40 flex items-center justify-center mx-auto mb-2">
                    <Check className="w-6 h-6 text-gold" style={{ strokeWidth: '1px' }} />
                  </div>
                  <span className="font-sans text-[8px] tracking-widest text-gold uppercase block">TRANSMITTED SUCCESSFULLY</span>
                  <h3 className="font-serif italic text-2xl text-white font-light">Inquiry Lodged</h3>
                  <p className="font-sans text-xs text-ivory/60 max-w-sm mx-auto leading-relaxed font-light">
                    Your request for the <strong>Private Fallen Ash Chamber</strong> has been recorded. Our Special Events Concierge will reach out via <span className="text-gold">{inquiry.email}</span> within the next business hour.
                  </p>
                  <button
                    type="button"
                    onClick={() => setInquiry({ ...inquiry, submitted: false })}
                    className="text-xs font-sans text-gold underline hover:text-ivory uppercase tracking-wider block mx-auto pt-4 cursor-pointer"
                  >
                    Edit Inquiry details
                  </button>
                </div>
              )}
            </div>

          </div>
        )}

        {/* ==================== TAB 3: MIDSUMMER FIRE FEAST RESERVATIONS ==================== */}
        {activeTab === 'fire-feast' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start animate-fade-in">
            
            {/* Guide & Booking policy details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-[#141414] border border-gold/25 p-8 relative overflow-hidden rounded-none">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 blur-xl pointer-events-none"></div>
                <div className="flex items-center gap-1.5 mb-3">
                  <Sparkles className="w-4 h-4 text-gold" />
                  <span className="font-mono text-[9px] text-gold tracking-widest uppercase font-bold">Exclusive Seasonal Feast</span>
                </div>
                <h3 className="font-serif italic text-xl tracking-wide text-white font-light mb-4">Midsummer Fire Feast</h3>
                <p className="font-sans text-xs text-ivory/70 leading-relaxed font-light mb-4 text-justify">
                  A high-intensity progressive 6-course dining experience held strictly on select Sundays during the midsummer solstice period. Our dishes focus on sweet cherrywood combustion, charcoal slow-roasts, and fresh regional stone fruits.
                </p>
                <ul className="space-y-4 font-sans text-xs text-ivory/70 leading-relaxed font-light">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 bg-gold mt-2 shrink-0 rounded-none"></span>
                    <span><strong>Admission:</strong> Included in the ticket is our 6-course Tasting menu. Cellar pairings can be pre-arranged or selected live.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 bg-gold mt-2 shrink-0 rounded-none"></span>
                    <span><strong>Timings:</strong> Sittings are held in two sessions: Afternoon (12:00 – 15:30) and Twilight (17:30 – 21:30). Sittings are strictly prompt.</span>
                  </li>
                </ul>
              </div>

              {/* Event card detail */}
              <div className="border border-white/5 p-8 flex flex-col justify-between h-[230px] bg-charcoal-light relative rounded-none">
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

            {/* Interactive Booking Form / Success Receipt */}
            <div className="lg:col-span-7 bg-[#141414] border border-gold/15 p-8 md:p-10 rounded-none">
              {!isFeastBooked ? (
                <form onSubmit={handleFeastBookingSubmit} className="space-y-6">
                  <p className="font-sans text-[10px] tracking-widest text-gold uppercase border-b border-ivory/5 pb-2">FEAST REGISTRATION PORTAL</p>
                  
                  {/* Grid fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Guest Name</label>
                      <input 
                        type="text" 
                        required
                        value={feastData.name}
                        onChange={(e) => setFeastData({...feastData, name: e.target.value})}
                        placeholder="e.g. Vance Miller"
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                    </div>
                    {/* Phone */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        value={feastData.phone}
                        onChange={(e) => setFeastData({...feastData, phone: e.target.value})}
                        placeholder="e.g. +44 7911 000"
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Email */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={feastData.email}
                        onChange={(e) => setFeastData({...feastData, email: e.target.value})}
                        placeholder="vance@miller.com"
                        className="w-full bg-[#0F0F0F] text-ivory font-sans text-xs px-4 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      />
                    </div>
                    {/* Date select */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Feast Date</label>
                      <select 
                        value={feastData.date}
                        onChange={(e) => setFeastData({...feastData, date: e.target.value})}
                        className="w-full bg-[#0F0F0F] text-ivory font-mono text-xs px-3 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      >
                        <option value="2026-06-21" className="bg-charcoal text-white">Sunday, June 21 (Solstice Feast)</option>
                        <option value="2026-06-28" className="bg-charcoal text-white">Sunday, June 28 (Midsummer Harvest)</option>
                        <option value="2026-07-05" className="bg-charcoal text-white">Sunday, July 5 (High Summer Hearth)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Guest Count */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Guests count</label>
                      <select 
                        value={feastData.partySize}
                        onChange={(e) => setFeastData({...feastData, partySize: parseInt(e.target.value)})}
                        className="w-full bg-[#0F0F0F] text-ivory font-mono text-xs px-3 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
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
                        className="w-full bg-[#0F0F0F] text-ivory font-mono text-xs px-3 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
                      >
                        <option value="afternoon" className="bg-charcoal text-white">Afternoon (12:00)</option>
                        <option value="twilight" className="bg-charcoal text-white">Twilight (17:30)</option>
                      </select>
                    </div>
                    {/* Wine Pairing preset */}
                    <div>
                      <label className="font-sans text-[10px] text-ivory/60 tracking-wider uppercase block mb-2">Wine Pairing add-on</label>
                      <select 
                        value={feastData.pairing}
                        onChange={(e) => setFeastData({...feastData, pairing: e.target.value})}
                        className="w-full bg-[#0F0F0F] text-ivory font-mono text-xs px-3 py-3 border border-ivory/10 focus:outline-none focus:border-gold rounded-none"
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
                          className={`p-4 text-left border transition-all duration-300 flex flex-col justify-between rounded-none min-h-[80px] cursor-pointer ${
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
                  <div className="w-12 h-12 rounded-none bg-gold/10 border border-gold/40 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6 text-gold" style={{ strokeWidth: '1px' }} />
                  </div>
                  
                  <span className="font-sans text-[9px] tracking-[0.3em] text-gold uppercase block">INVITATION REQUESTED</span>
                  <h3 className="font-serif text-3xl font-light text-white italic">Seat Reserved</h3>
                  
                  <p className="font-sans text-xs text-ivory/60 max-w-md mx-auto leading-relaxed">
                    Pleasure hosting you for the Feast, <strong>{feastData.name}</strong>. A digital ledger verification link and event details map has been dispatched to <span className="text-gold underline">{feastData.email}</span>.
                  </p>

                  <div className="bg-[#0F0F0F] border border-ivory/5 p-6 max-w-sm mx-auto space-y-3 rounded-none">
                    <p className="font-sans text-[8px] text-ivory/40 uppercase tracking-widest pl-1 border-b border-ivory/5 pb-1.5">Official Guest Card</p>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/50">Feast Reference:</span>
                      <span className="text-gold font-bold">{feastRefCode}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/50">Party Size:</span>
                      <span className="text-ivory">{feastData.partySize} Seated Feaster(s)</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/50">Chamber:</span>
                      <span className="text-ivory uppercase">{feastData.seatType} counter</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/50">Date & Session:</span>
                      <span className="text-ivory">{feastData.date} @ {feastData.session === 'afternoon' ? 'Afternoon (12:00)' : 'Twilight (17:30)'}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ivory/50">Wine Pairing Preset:</span>
                      <span className="text-gold uppercase font-bold">{feastData.pairing}</span>
                    </div>
                  </div>

                  <div className="pt-6">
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
                      className="text-xs font-sans text-gold hover:text-ivory border-b border-gold uppercase tracking-[0.15em] pb-1 cursor-pointer"
                    >
                      Book Another Seating
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
