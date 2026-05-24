/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServiceDetailHub } from './components/ServiceDetailHub';
import { BookingDrawer } from './components/BookingDrawer';
import { teamMembers } from './data';
import { DanceClass, StudioSpace, InfluencerProfile } from './types';
import { Sparkles, MapPin, Mail, Phone, Calendar, Heart, Globe } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('experience');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Cart item lists
  const [workshops, setWorkshops] = useState<DanceClass[]>([]);
  const [floorRentals, setFloorRentals] = useState<{ studio: StudioSpace; date: string; timeSlot: string; duration: number; totalPrice: number; extras: string[] }[]>([]);
  const [photoSessions, setPhotoSessions] = useState<{ packageTitle: string; date: string; time: string; totalPrice: number; extras: string[] }[]>([]);
  const [influencerCampaigns, setInfluencerCampaigns] = useState<{ influencers: InfluencerProfile[]; clientName: string; objectives: string; budget: string }[]>([]);
  const [customProposals, setCustomProposals] = useState<{ title: string; budget: string; description: string; responseHtml: string }[]>([]);

  // Local persistent state
  useEffect(() => {
    const savedClasses = localStorage.getItem('cms_workshops');
    const savedRentals = localStorage.getItem('cms_rentals');
    const savedPhotos = localStorage.getItem('cms_photos');
    if (savedClasses) setWorkshops(JSON.parse(savedClasses));
    if (savedRentals) setFloorRentals(JSON.parse(savedRentals));
    if (savedPhotos) setPhotoSessions(JSON.parse(savedPhotos));
  }, []);

  const saveToLocalStorage = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // State handlers
  const handleAddClassToCart = (cl: DanceClass) => {
    const updated = [...workshops, cl];
    setWorkshops(updated);
    saveToLocalStorage('cms_workshops', updated);
  };

  const handleAddFloorRental = (rental: { studio: StudioSpace; date: string; timeSlot: string; duration: number; totalPrice: number; extras: string[] }) => {
    const updated = [...floorRentals, rental];
    setFloorRentals(updated);
    saveToLocalStorage('cms_rentals', updated);
  };

  const handleAddPhotoSession = (session: { packageTitle: string; date: string; time: string; totalPrice: number; extras: string[] }) => {
    const updated = [...photoSessions, session];
    setPhotoSessions(updated);
    saveToLocalStorage('cms_photos', updated);
  };

  const handleAddInfluencerCampaign = (camp: { influencers: InfluencerProfile[]; clientName: string; objectives: string; budget: string }) => {
    setInfluencerCampaigns([...influencerCampaigns, camp]);
  };

  const handleAddCustomProposal = (prop: { title: string; budget: string; description: string; responseHtml: string }) => {
    setCustomProposals([...customProposals, prop]);
  };

  // Removal handlers
  const handleRemoveClass = (idx: number) => {
    const updated = workshops.filter((_, i) => i !== idx);
    setWorkshops(updated);
    saveToLocalStorage('cms_workshops', updated);
  };

  const handleRemoveFloorRental = (idx: number) => {
    const updated = floorRentals.filter((_, i) => i !== idx);
    setFloorRentals(updated);
    saveToLocalStorage('cms_rentals', updated);
  };

  const handleRemovePhotoSession = (idx: number) => {
    const updated = photoSessions.filter((_, i) => i !== idx);
    setPhotoSessions(updated);
    saveToLocalStorage('cms_photos', updated);
  };

  const handleRemoveInfluencerCampaign = (idx: number) => {
    setInfluencerCampaigns(influencerCampaigns.filter((_, i) => i !== idx));
  };

  const handleRemoveCustomProposal = (idx: number) => {
    setCustomProposals(customProposals.filter((_, i) => i !== idx));
  };

  const handleClearCart = () => {
    setWorkshops([]);
    setFloorRentals([]);
    setPhotoSessions([]);
    setInfluencerCampaigns([]);
    setCustomProposals([]);
    localStorage.removeItem('cms_workshops');
    localStorage.removeItem('cms_rentals');
    localStorage.removeItem('cms_photos');
  };

  const totalCartCount = workshops.length + floorRentals.length + photoSessions.length + influencerCampaigns.length + customProposals.length;

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col font-sans selection:bg-rose-600 selection:text-white">
      
      {/* Premium Sticky Navigation Bar */}
      <Navbar 
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        cartCount={totalCartCount}
        toggleCart={() => setIsCartOpen(!isCartOpen)}
      />

      {/* Main Core Router */}
      <main className="flex-1">
        
        {currentTab === 'experience' && (
          <div className="animate-fade-in">
            {/* Cinematic Background Hero */}
            <Hero 
              onExploreClick={() => {
                const workspace = document.getElementById('experience');
                if (workspace) workspace.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* 8 Solutions Detail Hub */}
            <ServiceDetailHub 
              onAddClassToCart={handleAddClassToCart}
              onAddFloorRentalToCart={handleAddFloorRental}
              onAddPhotoSessionToCart={handleAddPhotoSession}
              onAddInfluencerCampaignToCart={handleAddInfluencerCampaign}
              onAddCustomProposal={handleAddCustomProposal}
            />
          </div>
        )}

        {currentTab === 'team' && (
          <div className="animate-fade-in max-w-7xl mx-auto py-16 px-4 md:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-mono font-bold tracking-[0.34em] text-amber-400 uppercase">Artistic Mentorship</span>
              <h2 className="font-sans font-black text-3xl sm:text-5xl uppercase tracking-tighter mt-2">
                Our Master Faculty
              </h2>
              <p className="max-w-xl mx-auto text-neutral-400 font-sans text-xs sm:text-sm mt-3">
                Instructors who have spent decades directing commercial cinema, choreographing theatre, modeling for cover pages, and training award-winning physical artists.
              </p>
            </div>

            {/* Faculty List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member) => (
                <div key={member.id} className="group relative bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden hover:border-amber-500/25 transition-all shadow-xl">
                  <div className="aspect-[4/5] overflow-hidden relative">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                    
                    {/* Floating role badge */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-[10px] font-mono uppercase bg-amber-500/10 border border-amber-500/20 text-amber-400 px-2 py-1 rounded font-bold">
                        {member.role}
                      </span>
                      <h4 className="font-sans font-extrabold text-lg text-white mt-2 group-hover:text-amber-300 transition-colors">
                        {member.name}
                      </h4>
                    </div>
                  </div>
                  <div className="p-4.5 bg-neutral-900">
                    <p className="text-xs text-neutral-400 leading-relaxed font-sans">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Promo CTA */}
            <div className="mt-16 bg-gradient-to-r from-neutral-900 to-rose-950/25 border border-white/5 p-8 sm:p-10 rounded-3xl text-center max-w-4xl mx-auto flex flex-col items-center gap-5">
              <div className="p-3.5 rounded-full bg-rose-500/10 text-rose-400">
                <Heart className="w-6 h-6 animate-pulse" />
              </div>
              <h4 className="font-sans font-black text-xl uppercase tracking-wider text-neutral-100">Want to join our training batch?</h4>
              <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
                Whether you are starting with contemporary floorwork flow or training professional models for structural modeling camera angles, our elite masters offer private term grooming.
              </p>
              <button 
                onClick={() => setCurrentTab('experience')}
                className="bg-white hover:bg-neutral-200 text-neutral-950 font-sans text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all active:scale-95 cursor-pointer"
              >
                Inquire Classes
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Corporate Styled Footer */}
      <footer className="bg-neutral-950 border-t border-neutral-800 py-12 px-4 md:px-8 text-neutral-400 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 border-b border-neutral-800 pb-10">
          
          {/* CMS Brand profile info */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-rose-600 flex items-center justify-center font-black text-white text-xs">
                C
              </div>
              <span className="font-sans font-black text-white uppercase italic tracking-wider">Creative Motion Studio</span>
            </div>
            <p className="font-sans text-neutral-500 leading-relaxed max-w-xs text-[11px] mt-1">
              Providing professional end-to-end media and visual execution solutions. Specialized in productions, active influencer campaigns, runway academy courses, and premium dance stages.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h5 className="font-mono text-[10px] uppercase font-bold text-neutral-200 tracking-wider mb-1">Ecosystem Solutions</h5>
            <button onClick={() => setCurrentTab('experience')} className="text-left text-neutral-500 hover:text-white transition-colors cursor-pointer w-fit">Production House & Photo Studio</button>
            <button onClick={() => setCurrentTab('experience')} className="text-left text-neutral-500 hover:text-white transition-colors cursor-pointer w-fit">Dance & Modeling Academy</button>
            <button onClick={() => setCurrentTab('experience')} className="text-left text-neutral-500 hover:text-white transition-colors cursor-pointer w-fit">Interactive Stage Rentals</button>
            <button onClick={() => setCurrentTab('experience')} className="text-left text-neutral-500 hover:text-white transition-colors cursor-pointer w-fit">Custom Media Campaigns</button>
          </div>

          {/* Contacts */}
          <div className="flex flex-col gap-2 font-sans">
            <h5 className="font-mono text-[10px] uppercase font-bold text-neutral-200 tracking-wider mb-1">Corporate Headquarters</h5>
            <p className="flex items-center gap-2 text-neutral-500">
              <MapPin className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
              <span>Studio Boulevard 4A, Creative District</span>
            </p>
            <p className="flex items-center gap-2 text-neutral-500">
              <Phone className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
              <span>+1 (CMS) 555-MOTION</span>
            </p>
            <p className="flex items-center gap-2 text-neutral-500">
              <Mail className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
              <span>director@creativemotionstudio.com</span>
            </p>
          </div>

          {/* Business Timings */}
          <div className="flex flex-col gap-2">
            <h5 className="font-mono text-[10px] uppercase font-bold text-neutral-200 tracking-wider mb-1">Operational Hours</h5>
            <div className="flex justify-between items-center text-neutral-500 text-[11px] my-0.5">
              <span>Weekdays:</span>
              <strong className="text-neutral-400">08:00 AM - 10:00 PM</strong>
            </div>
            <div className="flex justify-between items-center text-neutral-500 text-[11px] my-0.5">
              <span>Saturdays:</span>
              <strong className="text-neutral-400">09:00 AM - 11:30 PM</strong>
            </div>
            <div className="flex justify-between items-center text-rose-400 text-[11px] my-0.5 font-medium">
              <span>Sunday Rentals:</span>
              <span>By Pre-Reservation only</span>
            </div>
          </div>

        </div>

        {/* Legal and credits */}
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-neutral-600 font-mono">
          <div>
            © 2026 Creative Motion Studio (CMS). All Rights Reserved.
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-neutral-400">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-neutral-400">Privacy Protocols</a>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Globe className="w-3 h-3" />
              <span>Global Reach Alliance</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Unified Side Booking Drawer overlay portal */}
      <BookingDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        workshops={workshops}
        floorRentals={floorRentals}
        photoSessions={photoSessions}
        influencerCampaigns={influencerCampaigns}
        customProposals={customProposals}
        onRemoveClass={handleRemoveClass}
        onRemoveFloorRental={handleRemoveFloorRental}
        onRemovePhotoSession={handleRemovePhotoSession}
        onRemoveInfluencerCampaign={handleRemoveInfluencerCampaign}
        onRemoveCustomProposal={handleRemoveCustomProposal}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
