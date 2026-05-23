import React, { useState } from 'react';
import { MapPin, Phone, Mail, Compass, Star, Check, Send, Sparkles } from 'lucide-react';
import { WORKTIME_AND_CONTACT } from '../data';

export default function ContactSection() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubscribed(true);
  };

  return (
    <div id="contact-page" className="w-full bg-charcoal min-h-screen pt-24 pb-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <span className="font-mono text-[10px] tracking-[0.4em] text-gold uppercase block mb-3">THE ACCESS DESK</span>
          <h1 className="font-serif text-4xl sm:text-6xl text-ivory tracking-tight mb-4">Coordinates & Hours</h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-4"></div>
          <p className="font-sans text-xs sm:text-sm font-light text-ivory/70 max-w-2xl mx-auto leading-relaxed uppercase tracking-widest leading-relaxed">
            Nestled inside London's Hearth District. Easy access from Liverpool Street or Moorgate vaults.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact and address cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-charcoal-card border border-white/10 p-8 space-y-6">
              <span className="font-mono text-[9px] tracking-widest text-gold uppercase block">OFFICIAL RESIDENCE</span>
              
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-mono text-[10px] text-ivory tracking-wider uppercase font-bold mb-1">ADDRESS</h4>
                  <p className="font-serif text-sm text-ivory/90 leading-relaxed font-normal">{WORKTIME_AND_CONTACT.address}</p>
                </div>
              </div>

              <div className="w-full h-[1px] bg-white/5"></div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-mono text-[10px] text-ivory tracking-wider uppercase font-bold mb-1">RESERVATIONS DESK</h4>
                  <p className="font-mono text-xs text-ivory/90">{WORKTIME_AND_CONTACT.phone}</p>
                  <p className="text-[10px] text-ivory/40 mt-1">Operational Wednesday to Saturday: 12:00 – 17:00</p>
                </div>
              </div>

              <div className="w-full h-[1px] bg-white/5"></div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-mono text-[10px] text-ivory tracking-wider uppercase font-bold mb-1">ELECTRONIC MAIL</h4>
                  <p className="font-mono text-xs text-gold hover:underline">{WORKTIME_AND_CONTACT.email}</p>
                  <p className="text-[10px] text-ivory/40 mt-1">Direct feedback or press inquiries: press@emberandivy.com</p>
                </div>
              </div>
            </div>

            {/* Parking and Access Policy card */}
            <div className="bg-gradient-to-t from-white/[0.01] to-white/[0.04] border border-white/5 p-8 space-y-4">
              <h4 className="font-serif text-base text-white">Chamber Access Policies</h4>
              <p className="font-sans text-xs text-ivory/60 leading-relaxed font-light text-justify">
                <strong>Valet Seating:</strong> Dedicated underground secured parking is situated directly beneath Chiaroscuro Way. Validate your ledger slot card at our front desk.
              </p>
              <p className="font-sans text-xs text-ivory/60 leading-relaxed font-light text-justify">
                <strong>Dress Protocol:</strong> We kindly request smart causal attire. Athletic apparel or beachwear is gently discouraged inside our primary room.
              </p>
            </div>
          </div>

          {/* Interactive Cinematic map & Newsletter layout */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Dark Styled Map Mockup (Vivid, elegant vector design) */}
            <div className="border border-white/10 bg-charcoal-card p-2 relative">
              <span className="absolute top-6 left-6 z-10 font-mono text-[9px] tracking-widest bg-charcoal-card border border-white/10 text-gold px-3 py-1.5 uppercase font-bold flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} /> HEARTH STREET SYSTEM MAP
              </span>
              
              {/* Beautiful dark schematic vector outline map */}
              <div className="w-full h-[320px] bg-charcoal relative overflow-hidden flex items-center justify-center border border-white/5 select-none">
                {/* Simulated grid lines */}
                <div className="absolute inset-0 bg-grid opacity-10"></div>
                
                {/* Paths / Streets representation */}
                <div className="absolute w-[2px] h-full bg-white/5 left-1/3"></div>
                <div className="absolute w-[2px] h-full bg-white/5 left-[68%]"></div>
                <div className="absolute h-[2px] w-full bg-white/5 top-1/4"></div>
                <div className="absolute h-[2px] w-full bg-white/5 top-2/3"></div>
                
                {/* Diagonal river/thames mock curve */}
                <div className="absolute w-[140%] h-[120px] bg-deepgreen/45 rotate-12 -bottom-24 transform origin-bottom-left border-t border-white/10 select-none"></div>

                {/* Local Landmarks mock text */}
                <span className="font-mono text-[8px] tracking-[0.25em] text-ivory/20 absolute top-6 right-8">LIVERPOOL STREET HIGHWAY</span>
                <span className="font-mono text-[8px] tracking-[0.25em] text-ivory/20 absolute bottom-16 left-6 rotate-90 origin-bottom-left">MOORGATE VAULTS</span>
                <span className="font-mono text-[8px] tracking-[0.25em] text-ivory/20 absolute bottom-6 right-24">THAMES HARBOUR WATERWAY</span>

                {/* EMBER & IVY PIN (Vivid gold pulse) */}
                <div className="absolute top-[48%] left-[45%] flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-gold border-2 border-charcoal relative flex items-center justify-center">
                    <div className="absolute inset-0 w-8 h-8 -left-2 -top-2 rounded-full border border-gold animate-ping opacity-40"></div>
                    <Star className="w-2.5 h-2.5 text-charcoal" style={{ strokeWidth: '3' }} />
                  </div>
                  <div className="bg-charcoal/90 border border-gold text-[9px] font-mono tracking-widest text-gold px-2.5 py-1 mt-2 uppercase font-bold select-none text-shadow">
                    EMBER & IVY (EC2M 3TB)
                  </div>
                </div>

                {/* Scale HUD */}
                <div className="absolute bottom-4 right-4 bg-charcoal/80 px-2 py-1 border border-white/5 font-mono text-[8.5px] text-ivory/30">
                  MAP SCALE 1:200m
                </div>
              </div>
            </div>

            {/* Exclusive ledger VIP sign-up */}
            <div className="bg-charcoal-card border border-white/10 p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-2xl rounded-full"></div>
              
              <p className="font-mono text-[9px] tracking-widest text-gold uppercase mb-2">LEDGER OF FRIENDS</p>
              <h4 className="font-serif text-xl text-white mb-2 font-normal font-bold">Join our Premium Correspondence</h4>
              <p className="font-sans text-xs text-ivory/60 leading-relaxed font-light mb-6">
                Receive customized invitations to our seasonal outdoor forest grills, intimate chef counter-tasting experiences, and exclusive cellar reserve tastings.
              </p>

              {!isSubscribed ? (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input 
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your personal concierge email"
                    className="bg-charcoal text-ivory font-sans text-xs px-4 py-3.5 border border-white/15 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 rounded-none flex-grow"
                  />
                  <button
                    type="submit"
                    className="bg-gold hover:bg-gold-hover text-charcoal font-bold tracking-widest text-[10px] px-6 py-3.5 uppercase transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <span>JOIN</span>
                    <Send className="w-3.5 h-3.5 text-charcoal" />
                  </button>
                </form>
              ) : (
                <div className="p-4 bg-gold/5 border border-gold/40 flex items-center space-x-3 animate-fade-in">
                  <Check className="w-5 h-5 text-gold shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] text-gold font-bold uppercase tracking-wider">REGISTRATION COMPLETED</p>
                    <p className="text-xs text-ivory/80">Thank you. An introductory invitation card has been dispatched to <strong className="text-gold">{newsletterEmail}</strong>.</p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
