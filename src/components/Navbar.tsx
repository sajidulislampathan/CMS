/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Clapperboard, CalendarCheck, Sparkles, Menu, X, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  cartCount: number;
  toggleCart: () => void;
}

export function Navbar({ currentTab, setCurrentTab, cartCount, toggleCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const navItems = [
    { id: 'experience', label: 'Artistic Services' },
    { id: 'team', label: 'Master Faculty' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => { setCurrentTab('experience'); setMobileOpen(false); }}
        >
          <div className="w-10 h-10 bg-rose-600 rounded-full flex items-center justify-center font-black text-white text-lg transition-transform group-hover:scale-105">
            C
          </div>
          <div>
            <div className="font-sans font-black text-white text-lg md:text-xl tracking-tighter uppercase italic flex items-center gap-1.5">
              Creative Motion Studio
            </div>
            <div className="text-[10px] font-mono font-bold tracking-widest text-neutral-500 uppercase">MEDIA SOLUTIONS — LIVE</div>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`font-sans font-extrabold text-xs uppercase tracking-widest transition-all relative py-1 ${
                currentTab === item.id 
                  ? 'text-rose-500' 
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {item.label}
              {currentTab === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-rose-600 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Utility Actions */}
        <div className="flex items-center gap-4">
          <button
            id="nav-cart-btn"
            onClick={toggleCart}
            className="relative p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 transition-all text-neutral-200 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 flex items-center justify-center bg-rose-600 rounded-full text-[10px] text-white font-bold leading-none animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-neutral-400 hover:text-white md:hidden flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-neutral-950 border-b border-neutral-800 p-5 flex flex-col gap-4 md:hidden animate-in fade-in slide-in-from-top-4 duration-200">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setCurrentTab(item.id); setMobileOpen(false); }}
              className={`text-left font-sans font-black uppercase italic py-2.5 border-b border-neutral-800 transition-colors ${
                currentTab === item.id ? 'text-rose-500' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
