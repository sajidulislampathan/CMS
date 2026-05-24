/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  X, Trash2, Calendar, Clock, DollarSign, CheckCircle2, Ticket, 
  Send, AlertCircle, ShoppingBag, Landmark, ArrowRight, UserCheck
} from 'lucide-react';
import { DanceClass, StudioSpace, InfluencerProfile } from '../types';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  workshops: DanceClass[];
  floorRentals: { studio: StudioSpace; date: string; timeSlot: string; duration: number; totalPrice: number; extras: string[] }[];
  photoSessions: { packageTitle: string; date: string; time: string; totalPrice: number; extras: string[] }[];
  influencerCampaigns: { influencers: InfluencerProfile[]; clientName: string; objectives: string; budget: string }[];
  customProposals: { title: string; budget: string; description: string; responseHtml: string }[];
  onRemoveClass: (index: number) => void;
  onRemoveFloorRental: (index: number) => void;
  onRemovePhotoSession: (index: number) => void;
  onRemoveInfluencerCampaign: (index: number) => void;
  onRemoveCustomProposal: (index: number) => void;
  onClearCart: () => void;
}

export function BookingDrawer({
  isOpen,
  onClose,
  workshops,
  floorRentals,
  photoSessions,
  influencerCampaigns,
  customProposals,
  onRemoveClass,
  onRemoveFloorRental,
  onRemovePhotoSession,
  onRemoveInfluencerCampaign,
  onRemoveCustomProposal,
  onClearCart
}: BookingDrawerProps) {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [checkedOut, setCheckedOut] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  // Invoice calculations
  const classesSum = workshops.reduce((sum, cl) => sum + cl.price, 0);
  const floorsSum = floorRentals.reduce((sum, f) => sum + f.totalPrice, 0);
  const photoSum = photoSessions.reduce((sum, p) => sum + p.totalPrice, 0);
  const totalInvoice = classesSum + floorsSum + photoSum;

  const totalCount = workshops.length + floorRentals.length + photoSessions.length + influencerCampaigns.length + customProposals.length;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setCheckedOut(true);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-5">
        <div className="w-screen max-w-lg bg-neutral-900 border-l border-neutral-800 text-white shadow-2xl flex flex-col h-full">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-neutral-800 bg-neutral-950 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-rose-500 animate-pulse" />
              <h3 className="font-sans font-black text-xs uppercase tracking-widest">
                Booking Inquiry Stack
              </h3>
              <span className="bg-neutral-950 border border-neutral-800 px-2 py-0.5 rounded text-[10px] font-mono font-bold text-neutral-400">
                {totalCount} Units
              </span>
            </div>
            
            <button 
              onClick={onClose}
              className="p-1 rounded-full bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer text-xs"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!checkedOut ? (
            <div className="flex-1 flex flex-col overflow-hidden">
              
              {/* Cart List Items scroll area */}
              <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-6">
                
                {totalCount === 0 && (
                  <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
                    <div className="p-4 rounded-full bg-white/5 text-neutral-600">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-neutral-300">Your Inquiry Stack is Empty</h4>
                      <p className="text-xs text-neutral-500 max-w-xs mt-1">Enroll in academy batches, book your stage slots, configure influencer campaigns, or customize your production packages to see items here.</p>
                    </div>
                  </div>
                )}

                {/* Workshops/Classes list */}
                {workshops.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-mono font-bold tracking-widest text-rose-400 uppercase mb-3">Enrolled Academy Batches</h4>
                    <div className="flex flex-col gap-2.5">
                      {workshops.map((cl, idx) => (
                        <div key={idx} className="bg-neutral-950 border border-white/5 p-3 rounded-xl flex items-start justify-between gap-3 relative overflow-hidden group">
                          <div>
                            <span className="text-[9px] font-mono text-neutral-500 uppercase">{cl.level} class </span>
                            <h5 className="font-sans font-bold text-xs text-neutral-100 group-hover:text-rose-300 transition-colors mt-0.5">{cl.style}</h5>
                            <p className="text-[10px] text-neutral-400 mt-1 font-sans">Instructor: {cl.instructor} | {cl.time}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs font-mono font-bold text-white">${cl.price}</span>
                            <button 
                              onClick={() => onRemoveClass(idx)}
                              className="text-neutral-500 hover:text-rose-500 p-1 rounded hover:bg-white/5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Floor rentals list */}
                {floorRentals.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase mb-3">Studio Spaces reserved</h4>
                    <div className="flex flex-col gap-2.5">
                      {floorRentals.map((r, idx) => (
                        <div key={idx} className="bg-neutral-950 border border-white/5 p-3 rounded-xl flex items-start justify-between gap-3 relative overflow-hidden group">
                          <div>
                            <span className="text-[9px] font-mono text-neutral-500 uppercase">Hourly Studio space</span>
                            <h5 className="font-sans font-bold text-xs text-neutral-100 group-hover:text-amber-300 transition-colors mt-0.5">{r.studio.name}</h5>
                            <p className="text-[10px] text-neutral-400 mt-1 font-sans">{r.date} | {r.timeSlot} ({r.duration} hrs)</p>
                            {r.extras.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1.5">
                                {r.extras.map((ex, i) => (
                                  <span key={i} className="text-[8px] bg-amber-500/10 text-amber-400 border border-amber-500/10 px-1 rounded-md">{ex}</span>
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs font-mono font-bold text-white">${r.totalPrice}</span>
                            <button 
                              onClick={() => onRemoveFloorRental(idx)}
                              className="text-neutral-500 hover:text-rose-500 p-1 rounded hover:bg-white/5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Photo sessions list */}
                {photoSessions.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-mono font-bold tracking-widest text-rose-400 uppercase mb-3">Photoshoot Sessions</h4>
                    <div className="flex flex-col gap-2.5">
                      {photoSessions.map((p, idx) => (
                        <div key={idx} className="bg-neutral-950 border border-white/5 p-3 rounded-xl flex items-start justify-between gap-3 relative overflow-hidden group">
                          <div>
                            <span className="text-[9px] font-mono text-neutral-500 uppercase">Imaging session</span>
                            <h5 className="font-sans font-bold text-xs text-neutral-100 group-hover:text-rose-300 transition-colors mt-0.5">{p.packageTitle}</h5>
                            <p className="text-[10px] text-neutral-400 mt-1 font-sans">{p.date} | Starting {p.time}</p>
                            {p.extras.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1.5">
                                {p.extras.map((ex, i) => (
                                  <span key={i} className="text-[8px] bg-rose-500/15 text-rose-300 border border-rose-500/10 px-1 rounded-md">{ex}</span>
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs font-mono font-bold text-white">${p.totalPrice}</span>
                            <button 
                              onClick={() => onRemovePhotoSession(idx)}
                              className="text-neutral-500 hover:text-rose-500 p-1 rounded hover:bg-white/5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Influencer Brand campaigns list */}
                {influencerCampaigns.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase mb-3">Influencers Collaborations</h4>
                    <div className="flex flex-col gap-2.5">
                      {influencerCampaigns.map((c, idx) => (
                        <div key={idx} className="bg-neutral-950 border border-white/5 p-3.5 rounded-xl flex items-start justify-between gap-3 relative overflow-hidden group">
                          <div className="flex-1">
                            <span className="text-[9px] font-mono text-neutral-500 uppercase">Brand Partner Brief</span>
                            <h5 className="font-sans font-bold text-xs text-neutral-200 mt-0.5">Campaign for: "{c.clientName}"</h5>
                            <p className="text-[10px] text-neutral-400 line-clamp-1 mt-0.5">Objective: {c.objectives}</p>
                            <div className="flex items-center gap-2 mt-2">
                              {c.influencers.map((inf, i) => (
                                <span key={i} className="text-[9px] bg-rose-500/10 border border-rose-500/10 text-rose-300 px-1.5 py-0.5 rounded">
                                  {inf.name}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[10px] font-mono font-bold text-amber-400 uppercase">{c.budget.split(' ')[0]}</span>
                            <button 
                              onClick={() => onRemoveInfluencerCampaign(idx)}
                              className="text-neutral-500 hover:text-rose-500 p-1 rounded hover:bg-white/5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Saved Custom Media Packages */}
                {customProposals.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-mono font-bold tracking-widest text-rose-400 uppercase mb-3">Custom Media Packages</h4>
                    <div className="flex flex-col gap-2.5">
                      {customProposals.map((p, idx) => (
                        <div key={idx} className="bg-neutral-950 border border-white/5 p-3.5 rounded-xl flex items-start justify-between gap-3 relative overflow-hidden group">
                          <div className="flex-1">
                            <span className="text-[9px] font-mono text-neutral-500 uppercase">Specialized Document</span>
                            <h5 className="font-sans font-bold text-xs text-neutral-100 mt-0.5">{p.title}</h5>
                            <p className="text-[10px] text-neutral-400 line-clamp-1 mt-1">Brief prompt: "{p.description}"</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[9px] font-mono text-amber-400 uppercase font-bold tracking-wide">{p.budget.split(' ')[0]}</span>
                            <button 
                              onClick={() => onRemoveCustomProposal(idx)}
                              className="text-neutral-500 hover:text-rose-500 p-1 rounded hover:bg-white/5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* Checkout Footer Form Panel */}
              {totalCount > 0 && (
                <div className="bg-neutral-950 border-t border-white/5 p-5 flex flex-col gap-4">
                  {/* Total Invoicing math */}
                  {totalInvoice > 0 && (
                    <div className="flex justify-between items-baseline py-1">
                      <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">Cumulative Fee Estimate</span>
                      <div className="flex items-baseline gap-1 text-right">
                        <span className="text-xl font-mono font-bold text-white">${totalInvoice}</span>
                        <span className="text-[10px] text-neutral-500">USD</span>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-3">
                    <h5 className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase font-black">Submit Inquiry Authentication</h5>
                    
                    <div className="flex flex-col gap-1.5">
                      <input
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Company Contact Person Name"
                        className="bg-neutral-900 border border-white/5 rounded-lg py-2.5 px-3.5 text-xs text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:border-amber-400"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="email"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="Active Email Address"
                        className="bg-neutral-900 border border-white/5 rounded-lg py-2.5 px-3.5 text-xs text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:border-amber-400"
                        required
                      />
                      <input
                        type="tel"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="Mobile Number"
                        className="bg-neutral-900 border border-white/5 rounded-lg py-2.5 px-3.5 text-xs text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting || !clientName.trim() || !clientEmail.trim()}
                      className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 text-white font-sans text-xs font-black uppercase py-4 rounded-xl shadow-lg shadow-rose-950/20 disabled:opacity-50 transition-all cursor-pointer mt-1"
                    >
                      {submitting ? 'Confirming Stack Allocations...' : 'Submit Media Solution Request'}
                    </button>
                  </form>
                </div>
              )}

            </div>
          ) : (
            // Success checkout confirmation state!
            <div className="flex-1 p-8 flex flex-col justify-center items-center text-center gap-6 animate-in fade-in duration-300">
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/35 rounded-full flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-8 h-8 animate-pulse" />
              </div>

              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-emerald-400">Allocation Successful</span>
                <h4 className="font-sans font-black text-xl uppercase tracking-wider text-white mt-2 mb-2">
                  Creative Agenda Booked!
                </h4>
                <p className="font-sans text-xs text-neutral-400 max-w-sm leading-relaxed">
                  Excellent, <strong className="text-white font-medium">{clientName}</strong>! Our studio coordinating team and director <strong className="text-white">Sasha Kovac</strong> have received your scheduling requests and generated AI proposals.
                </p>
              </div>

              {/* Simulated Ticket Card */}
              <div className="bg-neutral-950 border border-white/5 rounded-2xl p-5 w-full max-w-sm text-left font-mono text-xs flex flex-col gap-3 shadow-inner relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-tr from-amber-500 to-rose-600 opacity-10 filter blur-xl" />
                
                <div className="flex justify-between items-center text-[10px] text-neutral-500 border-b border-white/5 pb-2">
                  <span>TICKET ID: CMS-{Math.floor(Math.random() * 89999 + 10000)}</span>
                  <span className="text-amber-500">CONFIRMED</span>
                </div>

                <div className="flex flex-col gap-1 text-[11px] text-neutral-300">
                  <div><span className="text-neutral-500">CLIENT:</span> {clientName}</div>
                  <div><span className="text-neutral-500">EMAIL:</span> {clientEmail}</div>
                  {clientPhone && <div><span className="text-neutral-500">PHONE:</span> {clientPhone}</div>}
                </div>

                <div className="border-t border-dashed border-white/10 pt-3 flex flex-col gap-2.5 text-[11px]">
                  {workshops.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-neutral-500">ACADEMY SPOTS:</span>
                      <span className="text-neutral-300">{workshops.length} Active Classes</span>
                    </div>
                  )}
                  {floorRentals.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-neutral-500">STUDIO ASSIGNMENTS:</span>
                      <span className="text-neutral-300">{floorRentals.length} Time Slots</span>
                    </div>
                  )}
                  {photoSessions.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-neutral-500">PHOTO SHOOTS:</span>
                      <span className="text-neutral-300">{photoSessions.length} sessions</span>
                    </div>
                  )}
                  {influencerCampaigns.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-neutral-500">TALENT BRIEFS:</span>
                      <span className="text-neutral-300">{influencerCampaigns.length} campaigns</span>
                    </div>
                  )}
                  {customProposals.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-neutral-500">STAGING BRIEFS:</span>
                      <span className="text-neutral-300">{customProposals.length} AI Documents</span>
                    </div>
                  )}
                  
                  {totalInvoice > 0 && (
                    <div className="flex justify-between text-white font-bold border-t border-white/5 pt-2.5 mt-1.5 text-xs">
                      <span>CUMULATIVE INVOICE:</span>
                      <span>${totalInvoice} USD</span>
                    </div>
                  )}
                </div>

                <div className="text-[9px] text-neutral-500 text-center border-t border-white/5 pt-2 mt-1">
                  CMS MEDIA HOUSE • 3000 INCUBATION LINE
                </div>
              </div>

              <div className="flex flex-col gap-2 w-full mt-2">
                <button
                  onClick={() => {
                    onClearCart();
                    setCheckedOut(false);
                    onClose();
                  }}
                  className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold uppercase py-3.5 rounded-xl cursor-pointer"
                >
                  Return to Studio Workspace
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
