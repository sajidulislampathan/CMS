/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Film, Music, Sparkles, Calendar, DollarSign, Users, CheckCircle2, 
  Clock, Camera, User, BookOpen, Layers, Calculator, Play, ChevronRight, Video,
  Info, Loader2, RefreshCw, Star, BarChart, Sliders, Check, Globe
} from 'lucide-react';
import { mediaProjects, danceClasses, studioSpaces, influencerProfiles } from '../data';
import { DanceClass, StudioSpace, InfluencerProfile } from '../types';

interface ServiceDetailHubProps {
  onAddClassToCart: (classSlot: DanceClass) => void;
  onAddFloorRentalToCart: (rental: { studio: StudioSpace; date: string; timeSlot: string; duration: number; totalPrice: number; extras: string[] }) => void;
  onAddPhotoSessionToCart: (session: { packageTitle: string; date: string; time: string; totalPrice: number; extras: string[] }) => void;
  onAddInfluencerCampaignToCart: (campaign: { influencers: InfluencerProfile[]; clientName: string; objectives: string; budget: string }) => void;
  onAddCustomProposal: (prop: { title: string; budget: string; description: string; responseHtml: string }) => void;
}

export function ServiceDetailHub({ 
  onAddClassToCart, 
  onAddFloorRentalToCart, 
  onAddPhotoSessionToCart, 
  onAddInfluencerCampaignToCart,
  onAddCustomProposal
}: ServiceDetailHubProps) {
  
  // 8 Services tab routing
  const [activeTab, setActiveTab] = useState<'film' | 'music' | 'academy' | 'marketing' | 'influencer' | 'collab' | 'dance-rent' | 'photo-rent'>('film');

  // Success Message
  const [successMsg, setSuccessMsg] = useState('');

  // Tab 1: Film Production State
  const [filmType, setFilmType] = useState('Commercial Campaign Video');
  const [cameraPkg, setCameraPkg] = useState('2x ARRI Alexa Mini LF Set');
  const [filmDays, setFilmDays] = useState(2);
  const [extraColorist, setExtraColorist] = useState(true);
  const [extraDrone, setExtraDrone] = useState(false);

  // Tab 2: Music Production State
  const [musicService, setMusicService] = useState('Custom Cinematic Theme Score');
  const [soundTier, setSoundTier] = useState('Atmos Spatial 3D Audio');
  const [mixerVolume, setMixerVolume] = useState({ drums: 80, vocals: 90, synth: 70, bass: 65 });
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  // Tab 3: CMS Cultural Academy State
  const [academyStudent, setAcademyStudent] = useState('');
  const [selectedAcademyCourseId, setSelectedAcademyCourseId] = useState('dc1');
  const [academyNote, setAcademyNote] = useState('');

  // Tab 4: Digital Marketing State
  const [marketingReachGoal, setMarketingReachGoal] = useState(250000); // 250k views
  const [marketingPlatforms, setMarketingPlatforms] = useState<string[]>(['instagram', 'tiktok']);
  const [marketingBudget, setMarketingBudget] = useState('$2,500');
  const [marketingInquirySent, setMarketingInquirySent] = useState(false);

  // Tab 5: Influencer Marketing State
  const [selectedInfluencers, setSelectedInfluencers] = useState<string[]>(['inf1']);
  const [campClient, setCampClient] = useState('');
  const [campConcept, setCampConcept] = useState('Dynamic choreography review with streetwear lookbooks.');
  const [campBudget, setCampBudget] = useState('$5,000');

  // Tab 6: Brand Collab State
  const [collabBrandName, setCollabBrandName] = useState('');
  const [collabTier, setCollabTier] = useState('Primary Visual Sponsor');
  const [collabConcept, setCollabConcept] = useState('Exposed logo placement in high-end dance clips with dedicated sponsor billboards.');

  // Tab 7: Dance Floor Rent State
  const [selectedStudio, setSelectedStudio] = useState<string>('ss1');
  const [rentalDate, setRentalDate] = useState('2026-06-05');
  const [rentalTimeSlot, setRentalTimeSlot] = useState('14:00 - 18:00 (Evening)');
  const [rentalDuration, setRentalDuration] = useState(3);
  const [rentalExtras, setRentalExtras] = useState<string[]>(['rgb', 'smoke']);

  // Tab 8: Photo Studio Rent State
  const [selectedPhotoPkg, setSelectedPhotoPkg] = useState('Editorial Lookbook Package');
  const [photoDate, setPhotoDate] = useState('2026-06-10');
  const [photoTimeSlot, setPhotoTimeSlot] = useState('11:00 AM');
  const [photoRetouchHours, setPhotoRetouchHours] = useState(4);
  const [photoLightingAddon, setPhotoLightingAddon] = useState(true);

  // Quick Flash message
  const triggerFlash = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 4500);
  };

  // Pricing Estimators
  const calculateFilmCost = () => {
    const baseRates: Record<string, number> = {
      'Commercial Campaign Video': 2500,
      'Premium Music Video Clip': 1800,
      'High-Fashion Brand Teaser': 1200,
      'Live Concert Multi-Cam Capture': 3000
    };
    const camRates: Record<string, number> = {
      '1x RED V-Raptor Cinematic': 400,
      '2x ARRI Alexa Mini LF Set': 800,
      '1x Phantom Flex 4K (Ultra Slow-Mo)': 1200
    };
    const base = baseRates[filmType] || 1500;
    const cam = camRates[cameraPkg] || 500;
    const daysCost = filmDays * 600;
    const colorCost = extraColorist ? 500 : 0;
    const droneCost = extraDrone ? 350 : 0;
    return base + cam + daysCost + colorCost + droneCost;
  };

  const calculateMusicCost = () => {
    const baseRates: Record<string, number> = {
      'Choreography Mix & Master Alignment': 200,
      'Custom Cinematic Theme Score': 750,
      'Sponsor/Voiceover Ad SFX Suite': 350,
      'Full-Track Dance-Pop Production': 1200
    };
    const tierMultiplier = soundTier === 'Atmos Spatial 3D Audio' ? 1.4 : 1.0;
    const base = baseRates[musicService] || 500;
    return Math.round(base * tierMultiplier);
  };

  const selectedStudioObj = studioSpaces.find(s => s.id === selectedStudio) || studioSpaces[0];
  const calculateFloorCost = () => {
    return (selectedStudioObj.hourlyRate * rentalDuration) + (rentalExtras.length * 50);
  };

  const calculatePhotoCost = () => {
    const basePrice = selectedPhotoPkg === 'Editorial Lookbook Package' ? 450 : selectedPhotoPkg === 'Luxury Runway Portfolio' ? 750 : 250;
    return basePrice + (photoRetouchHours * 20) + (photoLightingAddon ? 120 : 0);
  };

  // Action Adders
  const handleAddFilmToStack = () => {
    const total = calculateFilmCost();
    const configDesc = `Type: ${filmType} | Cameras: ${cameraPkg} | Days: ${filmDays} | Extras: ${[extraColorist && "VFX master", extraDrone && "4K Aerial Quadcopter"].filter(Boolean).join(", ") || "None"}`;
    onAddCustomProposal({
      title: `Film Production: ${filmType}`,
      budget: `$${total}`,
      description: configDesc,
      responseHtml: `<div>Custom Cinematic configuration booked.</div>`
    });
    triggerFlash(`Film production configuration successfully added to stack! Budget: $${total}`);
  };

  const handleAddMusicToStack = () => {
    const total = calculateMusicCost();
    const configDesc = `Score: ${musicService} | Output: ${soundTier} | Mixer Balance: DRUM ${mixerVolume.drums}% / VOX ${mixerVolume.vocals}% / SYNTH ${mixerVolume.synth}%`;
    onAddCustomProposal({
      title: `Music Codecs: ${musicService}`,
      budget: `$${total}`,
      description: configDesc,
      responseHtml: `<div>Custom premium acoustics configured.</div>`
    });
    triggerFlash(`Soundtrack production package added to stack! Estimated fee: $${total}`);
  };

  const handleEnrollAcademy = () => {
    if (!academyStudent.trim()) {
      alert("Please enter the student's full name first.");
      return;
    }
    const cls = danceClasses.find(c => c.id === selectedAcademyCourseId) || danceClasses[0];
    onAddClassToCart({
      ...cls,
      // Modify student name representation dynamically
      instructor: `${cls.instructor} (Student: ${academyStudent})`
    });
    triggerFlash(`Enrolled ${academyStudent} in ${cls.style}. Spot added to stack!`);
    setAcademyStudent('');
  };

  const handleAddMarketingToStack = () => {
    const parsedPlatforms = marketingPlatforms.map(p => p.toUpperCase()).join(", ");
    onAddCustomProposal({
      title: `Digital Marketing Campaign`,
      budget: marketingBudget,
      description: `Target Reach: ${marketingReachGoal.toLocaleString()} views | Outlets: ${parsedPlatforms} | Freq: Daily Micro-reels`,
      responseHtml: `<div>Organic conversion setup.</div>`
    });
    triggerFlash(`Digital marketing launch parameters requested! Target: ${marketingReachGoal.toLocaleString()} views.`);
  };

  const handleAddInfluencersToStack = () => {
    const finalInfs = influencerProfiles.filter(i => selectedInfluencers.includes(i.id));
    if (finalInfs.length === 0) {
      alert("Please select at least one influencer from our directory.");
      return;
    }
    onAddInfluencerCampaignToCart({
      influencers: finalInfs,
      clientName: campClient.trim() || 'Premium Brand Inquirer',
      objectives: campConcept,
      budget: campBudget
    });
    triggerFlash(`Influencer campaign booked with ${finalInfs.length} creators for "${campClient || 'Premium Brand'}"`);
  };

  const handleAddCollabToStack = () => {
    if (!collabBrandName.trim()) {
      alert("Please specify the Sponsor Brand Name.");
      return;
    }
    onAddCustomProposal({
      title: `Brand Collaboration: ${collabBrandName}`,
      budget: '$5,000 (Sponsorship bracket)',
      description: `Tier: ${collabTier} | Concept: "${collabConcept.substring(0, 50)}..."`,
      responseHtml: `<div>Sponsor placement agreement.</div>`
    });
    triggerFlash(`Added brand collaboration inquiry for "${collabBrandName}" to stack.`);
    setCollabBrandName('');
  };

  const handleAddFloorRental = () => {
    onAddFloorRentalToCart({
      studio: selectedStudioObj,
      date: rentalDate,
      timeSlot: rentalTimeSlot,
      duration: rentalDuration,
      totalPrice: calculateFloorCost(),
      extras: rentalExtras.map(e => e === 'rgb' ? 'RGB Ceiling Lights' : e === 'smoke' ? 'Smoke Machine' : 'Technical Lead')
    });
    triggerFlash(`Dance floor rental (${selectedStudioObj.name}) successfully reserved! Date: ${rentalDate}.`);
  };

  const handleAddPhotoSession = () => {
    const finalExtrasList = [
      photoRetouchHours > 0 ? `${photoRetouchHours} Retouched Hours` : null,
      photoLightingAddon ? 'Premium Profoto Lighting' : null
    ].filter(Boolean) as string[];

    onAddPhotoSessionToCart({
      packageTitle: selectedPhotoPkg,
      date: photoDate,
      time: photoTimeSlot,
      totalPrice: calculatePhotoCost(),
      extras: finalExtrasList
    });
    triggerFlash(`Reserved photo session: "${selectedPhotoPkg}" package. Added to stack!`);
  };

  return (
    <section id="experience" className="bg-neutral-950 text-white py-16 px-4 md:px-8 border-b border-neutral-800 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Flash Notification Banner */}
        {successMsg && (
          <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 border border-neutral-800 text-white font-sans text-xs uppercase tracking-wider px-5 py-4.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
            <CheckCircle2 className="w-5 h-5 text-rose-500 animate-pulse" />
            <div>
              <span className="font-extrabold text-neutral-100 uppercase tracking-widest text-[11px]">ADDED TO WORKSPACE STACK</span>
              <p className="text-[10px] text-neutral-400 font-mono mt-0.5">{successMsg}</p>
            </div>
          </div>
        )}

        <div className="text-center mb-12">
          <span className="text-xs font-mono font-black tracking-[0.3em] text-rose-500 uppercase">Artistic Workspaces</span>
          <h2 className="font-sans font-black text-3xl sm:text-5xl uppercase tracking-tighter mt-2 mb-4">
            CMS SOLUTION DESK
          </h2>
          <p className="max-w-xl mx-auto text-neutral-400 font-sans text-xs uppercase tracking-wider">
            Explore our 8 prime service spheres. Configure pricing metrics, review student curriculums, or queue custom brand placements below.
          </p>
        </div>

        {/* Bento Grid Sphere Quick Selectors */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { id: 'film', title: 'Film Production', desc: 'Sleek music videos & commercial clips', color: 'from-rose-950 to-neutral-950 hover:border-rose-500' },
            { id: 'music', title: 'Music Production', desc: 'Scores, stems, and acoustics tuning', color: 'from-violet-950 to-neutral-950 hover:border-violet-500' },
            { id: 'academy', title: 'Cultural Academy', desc: 'Dance, Acting & Modeling Schools', color: 'from-emerald-950 to-neutral-950 hover:border-emerald-500' },
            { id: 'marketing', title: 'Digital Marketing', desc: 'Vertical views, retargeting & growth', color: 'from-fuchsia-950 to-neutral-950 hover:border-fuchsia-500' },
            { id: 'influencer', title: 'Influencer Marketing', desc: 'Roster matches and reach metrics', color: 'from-amber-950 to-neutral-950 hover:border-amber-500' },
            { id: 'collab', title: 'Brand Collaboration', desc: 'Brand embeds and sponsorships', color: 'from-cyan-950 to-neutral-950 hover:border-cyan-500' },
            { id: 'dance-rent', title: 'Dance Floor Rent', desc: 'Sprung floor hourly spaces', color: 'from-red-950 to-neutral-950 hover:border-red-500' },
            { id: 'photo-rent', title: 'Photo Studio Rent', desc: 'Cyclorama spaces & lookup light sets', color: 'from-zinc-900 to-neutral-950 hover:border-zinc-400' }
          ].map((item) => {
            const isSelected = activeTab === item.id;
            return (
              <div 
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as any);
                  const target = document.getElementById('hub-workdesk');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`bg-gradient-to-br ${item.color} border p-4.5 rounded-2xl cursor-pointer transition-all ${
                  isSelected ? 'border-rose-500 ring-1 ring-rose-500/50 scale-[1.02]' : 'border-neutral-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">Sphere</span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />}
                </div>
                <h4 className="font-sans font-black uppercase text-sm italic text-neutral-100 mt-2.5">{item.title}</h4>
                <p className="text-[10px] text-neutral-400 font-mono mt-1 break-words">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Tab Controls */}
        <div id="hub-workdesk" className="flex flex-wrap items-center justify-center gap-2 bg-neutral-900/40 border border-neutral-800 p-2 rounded-2xl mb-8 scroll-mt-24">
          {[
            { id: 'film', label: 'Film Production', icon: Film },
            { id: 'music', label: 'Music Production', icon: Music },
            { id: 'academy', label: 'CMS Cultural Academy', icon: BookOpen },
            { id: 'marketing', label: 'Digital Marketing', icon: Layers },
            { id: 'influencer', label: 'Influencer Marketing', icon: Users },
            { id: 'collab', label: 'Brand Collabs', icon: Sparkles },
            { id: 'dance-rent', label: 'Dance Floor Rent', icon: Video },
            { id: 'photo-rent', label: 'Photo Studio Rent', icon: Camera },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 font-sans font-extrabold text-[10px] uppercase tracking-wider px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-rose-600 border-transparent text-white shadow shadow-rose-950/40' 
                    : 'bg-neutral-950/30 text-neutral-400 border-neutral-800 hover:text-white hover:bg-neutral-900'
                }`}
              >
                <Icon className={`w-3 h-3 ${isSelected ? 'text-white' : 'text-neutral-500'}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Core Workspace Area */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden min-h-[480px] shadow-2xl relative">
          
          {/* TAB 1: FILM PRODUCTION */}
          {activeTab === 'film' && (
            <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in animate-in duration-200">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-500">
                    <Film className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold tracking-widest text-rose-500 uppercase">Director Board</span>
                    <h3 className="font-sans font-black text-xl sm:text-2xl uppercase tracking-wider text-white">Film Production Studio</h3>
                  </div>
                </div>
                <p className="text-neutral-300 font-sans text-xs sm:text-sm leading-relaxed">
                  Staging pristine commercials, high-tempo music video loops, acoustic sets, and cinematic narratives. Directed by award-winning cinematographers with high-speed crane setups, advanced gimbals, and high-fashion frame geometries.
                </p>

                {/* Video gallery row */}
                <div className="mt-2 border-t border-neutral-800/60 pt-4">
                  <h4 className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase mb-3">Featured Cinematic Portfolios</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {mediaProjects.filter(p => p.category === 'production').map(p => (
                      <div key={p.id} className="bg-neutral-950 border border-neutral-800 p-3 rounded-xl flex gap-3 items-center group">
                        <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0">
                          <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="text-xs font-sans font-bold text-neutral-200 truncate group-hover:text-rose-400 transition-colors uppercase">{p.title}</h5>
                          <p className="text-[10px] text-neutral-500 truncate mt-0.5">{p.stats}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive estimator tool */}
              <div className="lg:col-span-5 bg-neutral-950 border border-neutral-800 p-6 rounded-2xl flex flex-col gap-4">
                <div className="flex items-center gap-1.5 text-rose-400 font-sans text-[10px] font-bold uppercase tracking-widest bg-rose-500/10 px-2.5 py-1.5 rounded-lg border border-rose-500/15 w-fit">
                  <Sliders className="w-3 h-3 text-rose-500" />
                  Shotlist Cost Estimator
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Select Project Scope</label>
                  <select 
                    value={filmType}
                    onChange={(e) => setFilmType(e.target.value)}
                    className="bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-xs text-neutral-200 focus:outline-none focus:border-rose-500 w-full"
                  >
                    <option>Commercial Campaign Video</option>
                    <option>Premium Music Video Clip</option>
                    <option>High-Fashion Brand Teaser</option>
                    <option>Live Concert Multi-Cam Capture</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Camera Package Selection</label>
                  <select 
                    value={cameraPkg}
                    onChange={(e) => setCameraPkg(e.target.value)}
                    className="bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-xs text-neutral-200 focus:outline-none focus:border-rose-500 w-full"
                  >
                    <option>1x RED V-Raptor Cinematic</option>
                    <option>2x ARRI Alexa Mini LF Set</option>
                    <option>1x Phantom Flex 4K (Ultra Slow-Mo)</option>
                  </select>
                </div>

                <div className="flex items-center justify-between bg-neutral-900 p-2.5 rounded-lg border border-neutral-800">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase">Estimated Shoot Days</span>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setFilmDays(Math.max(1, filmDays - 1))}
                      className="w-6 h-6 rounded bg-neutral-800 flex items-center justify-center text-xs text-neutral-200 hover:bg-neutral-700 font-bold"
                    >
                      -
                    </button>
                    <span className="text-xs font-mono font-bold text-white">{filmDays}</span>
                    <button 
                      onClick={() => setFilmDays(Math.min(5, filmDays + 1))}
                      className="w-6 h-6 rounded bg-neutral-800 flex items-center justify-center text-xs text-neutral-200 hover:bg-neutral-700 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2 bg-neutral-900/40 p-3 rounded-lg border border-neutral-800/80">
                  <span className="text-[9px] font-mono text-neutral-400 uppercase mb-1">Production Enhancements</span>
                  <label className="flex items-center gap-2.5 text-[10px] text-neutral-300 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="accent-rose-600 rounded" 
                      checked={extraColorist}
                      onChange={(e) => setExtraColorist(e.target.checked)}
                    />
                    <span>VFX & Cinematic Colorist Master (+$500)</span>
                  </label>
                  <label className="flex items-center gap-2.5 text-[10px] text-neutral-300 cursor-pointer mt-1">
                    <input 
                      type="checkbox" 
                      className="accent-rose-600 rounded" 
                      checked={extraDrone}
                      onChange={(e) => setExtraDrone(e.target.checked)}
                    />
                    <span>4K Aerial Drone Operator (+$350)</span>
                  </label>
                </div>

                <div className="border-t border-neutral-800 pt-3.5 mt-1.5 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-neutral-400 uppercase">Estimated Proposal Package</span>
                    <div className="text-xl font-mono font-bold text-white">${calculateFilmCost()}</div>
                  </div>
                  <button
                    onClick={handleAddFilmToStack}
                    className="bg-rose-600 hover:bg-rose-500 text-white font-sans text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl cursor-pointer transition-all active:scale-95"
                  >
                    Select Package
                  </button>
                </div>
              </div>
            </div>
          )}


          {/* TAB 2: MUSIC PRODUCTION */}
          {activeTab === 'music' && (
            <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in animate-in duration-200">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-violet-500/10 text-violet-400">
                    <Music className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold tracking-widest text-violet-400 uppercase">Acoustic Station</span>
                    <h3 className="font-sans font-black text-xl sm:text-2xl uppercase tracking-wider text-white">Music Production Desk</h3>
                  </div>
                </div>
                <p className="text-neutral-300 font-sans text-xs sm:text-sm leading-relaxed">
                  Compose high-fidelity original background themes, synchronistic dance choreo soundtracks, advertising soundscapes, and digital mixing/mastering codecs optimized for streaming channels and speaker grids.
                </p>

                {/* Acoustic Sound Wave visual panel */}
                <div className="bg-neutral-950 border border-neutral-800 p-5 rounded-2xl flex flex-col gap-4 mt-2">
                  <div className="flex justify-between items-center bg-neutral-900 px-3.5 py-2.5 rounded-xl border border-neutral-800">
                    <div className="flex items-center gap-2.5">
                      <button 
                        onClick={() => setIsPlayingMusic(!isPlayingMusic)}
                        className="w-8 h-8 rounded-full bg-violet-600 hover:bg-violet-500 text-white flex items-center justify-center transition-colors shadow shadow-violet-950 cursor-pointer"
                      >
                        {isPlayingMusic ? <span className="w-2.5 h-2.5 bg-white rounded-xs" /> : <Play className="w-3 h-3 fill-white ml-0.5" />}
                      </button>
                      <div>
                        <span className="text-[10px] font-mono text-violet-400 font-bold uppercase">Dynamic Stem Console</span>
                        <p className="text-[9px] text-neutral-400 uppercase truncate">Audio status: {isPlayingMusic ? "Synthesizing frequencies..." : "Paused"}</p>
                      </div>
                    </div>
                    {isPlayingMusic && (
                      <div className="flex items-end gap-1 h-6 shrink-0">
                        <span className="w-1 bg-violet-500 animate-[bounce_0.8s_infinite_100ms]" style={{ height: '70% '}} />
                        <span className="w-1 bg-rose-500 animate-[bounce_0.6s_infinite_200ms]" style={{ height: '100% '}} />
                        <span className="w-1 bg-amber-500 animate-[bounce_0.7s_infinite_300ms]" style={{ height: '40% '}} />
                        <span className="w-1 bg-emerald-500 animate-[bounce_0.5s_infinite_150ms]" style={{ height: '85% '}} />
                      </div>
                    )}
                  </div>

                  {/* Multi-stems slider dashboard */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { key: 'drums', label: 'Drums Rhythm' },
                      { key: 'vocals', label: 'Vocal Stem' },
                      { key: 'synth', label: 'Synth Melodies' },
                      { key: 'bass', label: 'Bass Line' }
                    ].map((stem) => (
                      <div key={stem.key} className="space-y-1">
                        <div className="flex justify-between text-[9px] font-mono text-neutral-400">
                          <span>{stem.label}</span>
                          <span>{mixerVolume[stem.key as keyof typeof mixerVolume]}%</span>
                        </div>
                        <input 
                          type="range"
                          min="0"
                          max="100"
                          value={mixerVolume[stem.key as keyof typeof mixerVolume]}
                          onChange={(e) => setMixerVolume({
                            ...mixerVolume,
                            [stem.key]: Number(e.target.value)
                          })}
                          className="w-full accent-violet-500 h-1 bg-neutral-900 rounded-lg cursor-pointer"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Estimate configuration panel */}
              <div className="lg:col-span-5 bg-neutral-950 border border-neutral-800 p-6 rounded-2xl flex flex-col gap-4">
                <div className="flex items-center gap-1.5 text-violet-400 font-sans text-[10px] font-bold uppercase tracking-widest bg-violet-500/10 px-2.5 py-1.5 rounded-lg border border-violet-500/15 w-fit">
                  <Star className="w-3 h-3 text-violet-400" />
                  Score Configurations
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Audio Service Needed</label>
                  <select 
                    value={musicService}
                    onChange={(e) => setMusicService(e.target.value)}
                    className="bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-xs text-neutral-200 focus:outline-none focus:border-violet-500 w-full"
                  >
                    <option>Choreography Mix & Master Alignment</option>
                    <option>Custom Cinematic Theme Score</option>
                    <option>Sponsor/Voiceover Ad SFX Suite</option>
                    <option>Full-Track Dance-Pop Production</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Acoustics Output Standard</label>
                  <select 
                    value={soundTier}
                    onChange={(e) => setSoundTier(e.target.value)}
                    className="bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-xs text-neutral-200 focus:outline-none focus:border-violet-500 w-full"
                  >
                    <option>Standard Stereo Set</option>
                    <option>Atmos Spatial 3D Audio</option>
                  </select>
                </div>

                <div className="border-t border-neutral-800 pt-4 mt-6 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-neutral-400 uppercase">Synthesizer Quote</span>
                    <div className="text-xl font-mono font-bold text-white">${calculateMusicCost()}</div>
                  </div>
                  <button
                    onClick={handleAddMusicToStack}
                    className="bg-violet-600 hover:bg-violet-500 text-white font-sans text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl cursor-pointer transition-all active:scale-95"
                  >
                    Book Sound Package
                  </button>
                </div>
              </div>
            </div>
          )}


          {/* TAB 3: CMS CULTURAL ACADEMY */}
          {activeTab === 'academy' && (
            <div className="p-6 md:p-10 animate-fade-in animate-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-800 pb-5 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold tracking-widest text-emerald-400 uppercase">Elite Training Hub</span>
                    <h3 className="font-sans font-black text-xl sm:text-2xl uppercase tracking-wider text-white">CMS Cultural Academy</h3>
                  </div>
                </div>
                <div className="text-neutral-400 font-sans text-xs uppercase max-w-sm sm:text-right font-semibold">
                  Comprehensive grooming across Dance, Screen Acting, and Runway Fashion Modeling.
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 flex flex-col gap-3.5">
                  <h4 className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-extrabold border-b border-neutral-850 pb-1.5">Scheduled Cohorts</h4>
                  {danceClasses.map((cls) => (
                    <div 
                      key={cls.id} 
                      onClick={() => setSelectedAcademyCourseId(cls.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-center bg-neutral-950 hover:border-emerald-500/30 ${
                        selectedAcademyCourseId === cls.id ? 'border-emerald-500 ring-1 ring-emerald-500/30' : 'border-neutral-800'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[8px] font-mono uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-black">{cls.level}</span>
                          <span className="text-[9px] font-mono text-neutral-500">{cls.room} | {cls.day}</span>
                        </div>
                        <h5 className="text-sm font-sans font-extrabold text-neutral-200 group-hover:text-white uppercase italic">{cls.style}</h5>
                        <p className="text-[10px] text-neutral-400">Head Mentor: <strong className="text-neutral-200">{cls.instructor}</strong></p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono text-emerald-400 font-bold">${cls.price}/slot</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Academy Enrollment Form */}
                <div className="lg:col-span-5 bg-neutral-950 border border-neutral-800 p-6 rounded-2xl flex flex-col gap-4">
                  <span className="text-emerald-400 font-sans text-[10px] font-bold uppercase tracking-widest bg-emerald-500/10 px-2.5 py-1.5 rounded-lg border border-emerald-500/15 w-fit">
                    Student Enrollment portal
                  </span>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Student Full Name</label>
                    <input 
                      type="text"
                      value={academyStudent}
                      onChange={(e) => setAcademyStudent(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="bg-neutral-900 border border-neutral-850 rounded-lg p-2.5 text-xs text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Special Objectives / Health notes</label>
                    <textarea 
                      value={academyNote}
                      onChange={(e) => setAcademyNote(e.target.value)}
                      placeholder="Specify any posture focus direction or acting background experience (Optional)"
                      className="bg-neutral-900 border border-neutral-850 rounded-lg p-3 text-xs text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500 h-16 resize-none"
                    />
                  </div>

                  <button 
                    onClick={handleEnrollAcademy}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-bold uppercase py-3 rounded-xl transition-all active:scale-95 cursor-pointer mt-2"
                  >
                    Enroll & Add Class
                  </button>
                </div>
              </div>
            </div>
          )}


          {/* TAB 4: DIGITAL MARKETING */}
          {activeTab === 'marketing' && (
            <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in animate-in duration-200">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-fuchsia-500/10 text-fuchsia-400">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold tracking-widest text-fuchsia-400 uppercase">Reach Optimization</span>
                    <h3 className="font-sans font-black text-xl sm:text-2xl uppercase tracking-wider text-white">Digital Marketing Squad</h3>
                  </div>
                </div>
                <p className="text-neutral-300 font-sans text-xs sm:text-sm leading-relaxed">
                  Boost your digital footprints immediately. We construct modern, algorithmic high-frequency micro-reels layouts, manage vertical organic feeds, run optimized social retargeting pools, and deliver pristine CTR metrics.
                </p>

                {/* Estimated performance matrix */}
                <div className="bg-neutral-950 border border-neutral-800 p-5 rounded-2xl flex flex-col gap-4.5 mt-2">
                  <h4 className="text-[10px] font-mono tracking-widest text-fuchsia-400 uppercase font-black border-b border-neutral-855 pb-1.5">Interactive Campaign Forecaster</h4>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-[9px] font-mono text-neutral-400">
                      <span>AUDIENCE IMPRESSIONS GOAL</span>
                      <span className="font-bold text-fuchsia-400">{marketingReachGoal.toLocaleString()} Views</span>
                    </div>
                    <input 
                      type="range"
                      min="50000"
                      max="1500000"
                      step="50000"
                      value={marketingReachGoal}
                      onChange={(e) => setMarketingReachGoal(Number(e.target.value))}
                      className="w-full accent-fuchsia-500 h-1 bg-neutral-900 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-2 text-center">
                    <div className="bg-neutral-900 p-2.5 rounded-xl border border-neutral-800">
                      <span className="text-[8px] font-mono text-neutral-500">EST COST PER EXP</span>
                      <p className="text-[11px] font-mono font-extrabold text-white mt-0.5">$0.004</p>
                    </div>
                    <div className="bg-neutral-900 p-2.5 rounded-xl border border-neutral-800">
                      <span className="text-[8px] font-mono text-neutral-500">EST CONVERSIONS</span>
                      <p className="text-[11px] font-mono font-extrabold text-emerald-400 mt-0.5">+{Math.round(marketingReachGoal * 0.024).toLocaleString()}</p>
                    </div>
                    <div className="bg-neutral-900 p-2.5 rounded-xl border border-neutral-800">
                      <span className="text-[8px] font-mono text-neutral-500">CPM LEVEL</span>
                      <p className="text-[11px] font-mono font-extrabold text-violet-400 mt-0.5">Ultra Optimal</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Budget configuration and booking */}
              <div className="lg:col-span-5 bg-neutral-950 border border-neutral-800 p-6 rounded-2xl flex flex-col gap-4">
                <span className="text-fuchsia-400 font-sans text-[10px] font-bold uppercase tracking-widest bg-fuchsia-500/10 px-2.5 py-1.5 rounded-lg border border-fuchsia-500/15 w-fit">
                  Configure Media Outlets
                </span>

                <div className="space-y-2">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Target Channels</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['instagram', 'tiktok', 'youtube-shorts', 'facebook-reels'].map((plat) => {
                      const active = marketingPlatforms.includes(plat);
                      return (
                        <button
                          key={plat}
                          onClick={() => {
                            if (active) setMarketingPlatforms(marketingPlatforms.filter(p => p !== plat));
                            else setMarketingPlatforms([...marketingPlatforms, plat]);
                          }}
                          className={`text-left text-[10px] font-mono px-3 py-2 border rounded-xl font-bold uppercase transition-all ${
                            active 
                              ? 'bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/50' 
                              : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:border-neutral-700'
                          }`}
                        >
                          {plat.replace('-', ' ')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 mt-2">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Dedicated Sponsoring Ad Budget</label>
                  <select 
                    value={marketingBudget}
                    onChange={(e) => setMarketingBudget(e.target.value)}
                    className="bg-neutral-900 border border-neutral-850 rounded-lg p-2.5 text-xs text-neutral-200 focus:outline-none focus:border-fuchsia-500"
                  >
                    <option>$1,000 (Local Launch Pack)</option>
                    <option>$2,500 (City Scaled Standard)</option>
                    <option>$5000 (National Campaign Elite)</option>
                    <option>$10,000+ (Omnipresent Brand Focus)</option>
                  </select>
                </div>

                <button
                  onClick={handleAddMarketingToStack}
                  className="w-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-sans text-xs font-bold uppercase py-3 rounded-xl transition-all active:scale-95 cursor-pointer mt-4"
                >
                  Confirm Marketing Brief
                </button>
              </div>
            </div>
          )}


          {/* TAB 5: INFLUENCER MARKETING */}
          {activeTab === 'influencer' && (
            <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in animate-in duration-200">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold tracking-widest text-amber-500 uppercase">Affiliate Network</span>
                    <h3 className="font-sans font-black text-xl sm:text-2xl uppercase tracking-wider text-white">Influencer Marketing Pool</h3>
                  </div>
                </div>
                <p className="text-neutral-300 font-sans text-xs sm:text-sm leading-relaxed">
                  Bridge your product launch with elite content creator duos and streetwear icons. We stage viral videos, structural fashion walks, and product loop placements directly targeting millions of active followers.
                </p>

                {/* Influencers Selection catalog */}
                <div className="space-y-3 mt-1">
                  <h4 className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase font-black">Select Creators for campaign:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {influencerProfiles.map((inf) => {
                      const isSelected = selectedInfluencers.includes(inf.id);
                      return (
                        <div 
                          key={inf.id}
                          onClick={() => {
                            if (isSelected) setSelectedInfluencers(selectedInfluencers.filter(id => id !== inf.id));
                            else setSelectedInfluencers([...selectedInfluencers, inf.id]);
                          }}
                          className={`p-3 rounded-xl border bg-neutral-950 cursor-pointer hover:border-amber-500/30 transition-all text-left ${
                            isSelected ? 'border-amber-400 ring-1 ring-amber-400/40' : 'border-neutral-850'
                          }`}
                        >
                          <div className="w-full h-24 rounded-lg overflow-hidden mb-2 relative">
                            <img src={inf.imageUrl} alt={inf.name} className="w-full h-full object-cover" />
                            <div className="absolute bottom-1 right-1 bg-black/85 text-[8px] font-mono px-1 rounded text-amber-400 font-bold">{inf.engagement} Eng</div>
                          </div>
                          <h5 className="text-xs font-sans font-extrabold text-neutral-200 truncate uppercase">{inf.name}</h5>
                          <p className="text-[9px] font-mono text-neutral-500 truncate mt-0.5">IG: {inf.platforms.instagram || 'Not set'}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Booking panel */}
              <div className="lg:col-span-5 bg-neutral-950 border border-neutral-800 p-6 rounded-2xl flex flex-col gap-4">
                <span className="text-amber-500 font-sans text-[10px] font-bold uppercase tracking-widest bg-amber-500/10 px-2.5 py-1.5 rounded-lg border border-amber-500/15 w-fit">
                  Campaign Integration Details
                </span>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Brand/Client Name</label>
                  <input 
                    type="text"
                    value={campClient}
                    onChange={(e) => setCampClient(e.target.value)}
                    placeholder="e.g. Aether Apparels"
                    className="bg-neutral-900 border border-neutral-850 rounded-lg p-2.5 text-xs text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Primary Aesthetic Concept</label>
                  <textarea 
                    value={campConcept}
                    onChange={(e) => setCampConcept(e.target.value)}
                    placeholder="Briefly state target product and filming aesthetics guidelines"
                    className="bg-neutral-900 border border-neutral-850 rounded-lg p-2.5 text-xs text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 h-16 resize-none animate-in"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Target Roster Budget</label>
                  <select 
                    value={campBudget}
                    onChange={(e) => setCampBudget(e.target.value)}
                    className="bg-neutral-900 border border-neutral-850 rounded-lg p-2.5 text-xs text-neutral-200 focus:outline-none focus:border-amber-500"
                  >
                    <option>$2,500 (Starter Match)</option>
                    <option>$5,000 (Medium Campaign Reach)</option>
                    <option>$10,000 (High VIP Influencer Drive)</option>
                  </select>
                </div>

                <button 
                  onClick={handleAddInfluencersToStack}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-sans text-xs font-bold uppercase py-3 rounded-xl transition-all active:scale-95 cursor-pointer mt-2"
                >
                  Add Campaign Inquiry
                </button>
              </div>
            </div>
          )}


          {/* TAB 6: BRAND COLLABORATION */}
          {activeTab === 'collab' && (
            <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in animate-in duration-200">
              <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold tracking-widest text-cyan-400 uppercase">Dynamic Sponsorship</span>
                    <h3 className="font-sans font-black text-xl sm:text-2xl uppercase tracking-wider text-white">Brand Collaborations desk</h3>
                  </div>
                </div>
                <p className="text-neutral-300 font-sans text-xs sm:text-sm leading-relaxed">
                  Establish strategic elite sponsor placements in our original media choreography loops, feature apparel brands as principal costume partners or secure strategic product embed placements in our high-profile YouTube audio channels.
                </p>

                {/* Integration preview highlights */}
                <div className="bg-neutral-950 border border-neutral-800 p-5 rounded-2xl flex flex-col gap-3.5 mt-2">
                  <h4 className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-black border-b border-neutral-855 pb-1">CMS Premium Sponsor Streams</h4>
                  <div className="space-y-2.5">
                    <div className="flex items-start gap-3">
                      <span className="w-4 h-4 rounded bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-[9px] font-bold">A</span>
                      <div className="text-[11px] font-sans">
                        <strong className="text-neutral-200 uppercase">Principal Costume Partner:</strong> Dancers exclusively styled in sponsor streetwear shoes/shirts.
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-4 h-4 rounded bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-[9px] font-bold">B</span>
                      <div className="text-[11px] font-sans">
                        <strong className="text-neutral-200 uppercase">Overhead Billboards Integration:</strong> ARRI spotlight projections display Sponsor Logo elements.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sponsor request builder */}
              <div className="lg:col-span-12 xl:col-span-5 bg-neutral-950 border border-neutral-800 p-6 rounded-2xl flex flex-col gap-4 w-full">
                <span className="text-cyan-400 font-sans text-[10px] font-bold uppercase tracking-widest bg-cyan-500/10 px-2.5 py-1.5 rounded-lg border border-cyan-500/15 w-fit">
                  Sponsorship tier planner
                </span>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Sponsor Brand Name</label>
                  <input 
                    type="text"
                    value={collabBrandName}
                    onChange={(e) => setCollabBrandName(e.target.value)}
                    placeholder="e.g. Vertex Energy"
                    className="bg-neutral-900 border border-neutral-850 rounded-lg p-2.5 text-xs text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Sponsorship Level Tier</label>
                  <select 
                    value={collabTier}
                    onChange={(e) => setCollabTier(e.target.value)}
                    className="bg-neutral-900 border border-neutral-850 rounded-lg p-2.5 text-xs text-neutral-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option>Exclusive VIP Outfit Sponsor</option>
                    <option>Primary Visual Sponsor</option>
                    <option>Secondary Brand Banner Embed</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Placement Concept Outline</label>
                  <textarea 
                    value={collabConcept}
                    onChange={(e) => setCollabConcept(e.target.value)}
                    placeholder="Explain target marketing direction inside choreography captures..."
                    className="bg-neutral-900 border border-neutral-850 rounded-lg p-2.5 text-xs text-neutral-200 focus:outline-none focus:border-cyan-500 h-16 resize-none"
                  />
                </div>

                <button 
                  onClick={handleAddCollabToStack}
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-sans text-xs font-bold uppercase py-3 rounded-xl transition-all active:scale-95 cursor-pointer"
                >
                  Book Sponsorship Campaign
                </button>
              </div>
            </div>
          )}


          {/* TAB 7: DANCE FLOOR RENT */}
          {activeTab === 'dance-rent' && (
            <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in animate-in duration-200">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-red-500/10 text-red-500">
                    <Video className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold tracking-widest text-red-500 uppercase">Floor Reservations</span>
                    <h3 className="font-sans font-black text-xl sm:text-2xl uppercase tracking-wider text-white">Dance Floor Rent Space</h3>
                  </div>
                </div>
                <p className="text-neutral-300 font-sans text-xs sm:text-sm leading-relaxed">
                  Rent standard-shattering professional rehearsal studios with Harlequin sprung wooden floors, absolute acoustic isolation, and gorgeous smart mirrors designed for elite sync loops.
                </p>

                {/* Studio select radio highlights */}
                <div className="space-y-3.5 mt-1">
                  <h4 className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase font-black">Select Studio Level:</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {studioSpaces.map((st) => (
                      <div 
                        key={st.id}
                        onClick={() => setSelectedStudio(st.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer hover:border-red-500/40 transition-all flex items-center justify-between bg-neutral-950 ${
                          selectedStudio === st.id ? 'border-red-500 ring-1 ring-red-500/30' : 'border-neutral-850'
                        }`}
                      >
                        <div className="space-y-1">
                          <h5 className="text-sm font-sans font-extrabold text-neutral-100 uppercase italic">{st.name}</h5>
                          <p className="text-[10px] text-neutral-400 font-mono">Capacity: {st.capacity} practitioners | Area: {st.area}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-mono text-red-400 font-bold">${st.hourlyRate}/hr</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Booking configurator */}
              <div className="lg:col-span-5 bg-neutral-950 border border-neutral-800 p-6 rounded-2xl flex flex-col gap-4">
                <span className="text-red-500 font-sans text-[10px] font-bold uppercase tracking-widest bg-red-500/10 px-2.5 py-1.5 rounded-lg border border-red-500/15 w-fit">
                  Reserve Floor Hours
                </span>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Select Date</label>
                    <input 
                      type="date"
                      value={rentalDate}
                      onChange={(e) => setRentalDate(e.target.value)}
                      className="bg-neutral-900 border border-neutral-850 rounded-lg p-2 text-xs text-neutral-200 focus:outline-none focus:border-red-500"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Duration (Hours)</label>
                    <select 
                      value={rentalDuration}
                      onChange={(e) => setRentalDuration(Number(e.target.value))}
                      className="bg-neutral-900 border border-neutral-850 rounded-lg p-2 text-xs text-neutral-200 focus:outline-none"
                    >
                      {[2, 3, 4, 6, 8].map(h => (
                        <option key={h} value={h}>{h} Hours</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Time Slot</label>
                  <select 
                    value={rentalTimeSlot}
                    onChange={(e) => setRentalTimeSlot(e.target.value)}
                    className="bg-neutral-900 border border-neutral-850 rounded-lg p-2.5 text-xs text-neutral-200 focus:outline-none w-full"
                  >
                    <option>09:00 - 13:00 (Morning Session)</option>
                    <option>14:00 - 18:00 (Evening Session)</option>
                    <option>19:00 - 23:00 (Night Sequence Stage)</option>
                  </select>
                </div>

                <div className="space-y-1 mt-1">
                  <span className="text-[9px] font-mono text-neutral-400 uppercase">Add production extras (+$50 each)</span>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {[
                      { id: 'rgb', label: 'RGB ceiling presets' },
                      { id: 'smoke', label: 'Smoke emitter system' }
                    ].map(ext => {
                      const active = rentalExtras.includes(ext.id);
                      return (
                        <button
                          key={ext.id}
                          onClick={() => {
                            if (active) setRentalExtras(rentalExtras.filter(e => e !== ext.id));
                            else setRentalExtras([...rentalExtras, ext.id]);
                          }}
                          className={`text-left text-[10px] px-3 py-2 border rounded-lg font-bold transition-all ${
                            active 
                              ? 'bg-red-500/15 text-red-400 border-red-500/40' 
                              : 'bg-neutral-900 text-neutral-400 border-neutral-850 hover:border-neutral-700'
                          }`}
                        >
                          {ext.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-neutral-800 pt-3.5 mt-2.5 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-neutral-400">Total Estimation</span>
                    <div className="text-xl font-mono font-bold text-white">${calculateFloorCost()}</div>
                  </div>
                  <button 
                    onClick={handleAddFloorRental}
                    className="bg-red-600 hover:bg-red-500 text-white font-sans text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all active:scale-95 cursor-pointer"
                  >
                    Book Stage Space
                  </button>
                </div>
              </div>
            </div>
          )}


          {/* TAB 8: PHOTO STUDIO RENT */}
          {activeTab === 'photo-rent' && (
            <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in animate-in duration-200">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-zinc-800 text-neutral-200">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold tracking-widest text-neutral-300 uppercase">Studio Spaces</span>
                    <h3 className="font-sans font-black text-xl sm:text-2xl uppercase tracking-wider text-white">Photo Studio Rent</h3>
                  </div>
                </div>
                <p className="text-neutral-300 font-sans text-xs sm:text-sm leading-relaxed">
                  Rent professional Cyclorama studio spaces equipped with high-end Profoto monolight sets, standard softboxes, white/green infinite backdrops, and dedicated green room entries.
                </p>

                {/* Info block */}
                <div className="bg-neutral-950 border border-neutral-800 p-5 rounded-2xl flex flex-col gap-3 mt-1">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase font-black">Exclusive Backdrops available:</span>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="bg-neutral-900 px-3 py-1 rounded-md border border-neutral-800">Infinite Cyclorama White</span>
                    <span className="bg-neutral-900 px-3 py-1 rounded-md border border-neutral-800">Chromakey Infinite Green Set</span>
                    <span className="bg-neutral-900 px-3 py-1 rounded-md border border-neutral-800">Brutalist Concrete Slabs</span>
                  </div>
                </div>
              </div>

              {/* Selector form */}
              <div className="lg:col-span-5 bg-neutral-950 border border-neutral-800 p-6 rounded-2xl flex flex-col gap-4">
                <span className="text-neutral-300 font-sans text-[10px] font-bold uppercase tracking-widest bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5 w-fit">
                  Photo Campaign Estimator
                </span>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Package Style</label>
                  <select 
                    value={selectedPhotoPkg}
                    onChange={(e) => setSelectedPhotoPkg(e.target.value)}
                    className="bg-neutral-900 border border-neutral-850 rounded-lg p-2.5 text-xs text-neutral-200 focus:outline-none w-full"
                  >
                    <option>Editorial Lookbook Package ($450)</option>
                    <option>Luxury Runway Portfolio ($750)</option>
                    <option>Basic Casting Headshots ($250)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Date</label>
                    <input 
                      type="date"
                      value={photoDate}
                      onChange={(e) => setPhotoDate(e.target.value)}
                      className="bg-neutral-900 border border-neutral-850 rounded-lg p-2 text-xs text-neutral-200 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Entry Time</label>
                    <input 
                      type="text"
                      value={photoTimeSlot}
                      onChange={(e) => setPhotoTimeSlot(e.target.value)}
                      className="bg-neutral-900 border border-neutral-850 rounded-lg p-2 text-xs text-neutral-200 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between bg-neutral-900 p-2.5 rounded-lg border border-neutral-800">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase">Extra Retouch Hours (+$20/hr)</span>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setPhotoRetouchHours(Math.max(0, photoRetouchHours - 1))}
                      className="w-6 h-6 rounded bg-neutral-800 flex items-center justify-center text-xs text-neutral-250 hover:bg-neutral-700"
                    >
                      -
                    </button>
                    <span className="text-xs font-mono font-bold text-white">{photoRetouchHours} hrs</span>
                    <button 
                      onClick={() => setPhotoRetouchHours(Math.min(10, photoRetouchHours + 1))}
                      className="w-6 h-6 rounded bg-neutral-800 flex items-center justify-center text-xs text-neutral-250 hover:bg-neutral-700"
                    >
                      +
                    </button>
                  </div>
                </div>

                <label className="flex items-center gap-2.5 text-[10px] text-neutral-300 cursor-pointer bg-neutral-900/60 p-3 rounded-lg border border-neutral-850">
                  <input 
                    type="checkbox" 
                    className="accent-rose-500 rounded" 
                    checked={photoLightingAddon}
                    onChange={(e) => setPhotoLightingAddon(e.target.checked)}
                  />
                  <span>Premium Profoto Lighting Pack (+$120)</span>
                </label>

                <div className="border-t border-neutral-850 pt-3.5 mt-1.5 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-neutral-400">Total Estimation</span>
                    <div className="text-xl font-mono font-bold text-white">${calculatePhotoCost()}</div>
                  </div>
                  <button 
                    onClick={handleAddPhotoSession}
                    className="bg-neutral-300 hover:bg-white text-neutral-950 font-sans text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all active:scale-95 cursor-pointer"
                  >
                    Res Photo Studio
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
