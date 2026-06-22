/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MarketItem } from "../types";
import { SoftButton } from "./common/Button";
import { X, Sparkles, ShieldCheck, Wand2, ShoppingBag, Package } from "lucide-react";
import { cn } from "../lib/utils";

const MARKET_ITEMS: MarketItem[] = [
  { id: '1', name: 'Forest Spirit', description: 'A gentle companion from the deep woods.', price: 100, type: 'accessory', image: 'https://lh3.googleusercontent.com/d/1AUaHGnlDbcNK3uDgKkxO0bUcTNT6tjR3' },
  { id: '2', name: 'Midnight Spark', description: 'Glows softly in the dark of night.', price: 150, type: 'accessory', image: 'https://lh3.googleusercontent.com/d/1fQt-7UG5Ak8-MEc5_e9jLZjKZRHSGVHu' },
  { id: '3', name: 'Autumn Leaf', description: 'Has the wisdom of the changing seasons.', price: 120, type: 'accessory', image: 'https://lh3.googleusercontent.com/d/17leFvtY8QmSjYKyygHn-zKXlEfGkqGJy' },
  { id: '4', name: 'Cyber Neon', description: 'A futuristic digital lifeform.', price: 250, type: 'accessory', image: 'https://lh3.googleusercontent.com/d/1EXiXift-Z9Hgbk0a2x-XbBwsLfVk6HWa' },
  { id: '5', name: 'Ocean Mist', description: 'Born from the sea breeze and salty waves.', price: 180, type: 'accessory', image: 'https://lh3.googleusercontent.com/d/12Kf2y61PMbKpj77kIqpKPjK5VHl30QJz' },
  { id: '6', name: 'Sunset Glow', description: 'Radiates the warmth of a setting sun.', price: 200, type: 'accessory', image: 'https://lh3.googleusercontent.com/d/1bYthKE3WaUvwPKT1k9HNc8nl3phPvS0v' },
  { id: '7', name: 'Frost Bite', description: 'A cool friend from the icy peaks.', price: 220, type: 'accessory', image: 'https://lh3.googleusercontent.com/d/1JcGgYEbLXppR4juptrGOAVw7JXV3ldyD' },
  { id: '8', name: 'Pudding', description: 'Fresh and delicious magic pudding.', price: 2, type: 'accessory', image: 'https://lh3.googleusercontent.com/d/1FAyWFPrDhcwQmLUR6BadYqzwWaB1sem_' },
  { id: '9', name: 'Golden Sun', description: 'The brightest companion in the garden.', price: 300, type: 'accessory', image: 'https://lh3.googleusercontent.com/d/16uZK4vBUCVYD_24DV5yRA7Ad_5oUwQJh' },
  { id: '10', name: 'Grape Soda', description: 'Sweet, bubbly, and full of energy.', price: 160, type: 'accessory', image: 'https://lh3.googleusercontent.com/d/1zCiXV8oV9fyTNoW2PJ6zAUK2Q_fpDxvR' },
  { id: '11', name: 'Emerald Gem', description: 'Sparkles with the magic of legends.', price: 500, type: 'spell', image: 'https://lh3.googleusercontent.com/d/1qjBMTezoed1yInxHyU6DPpDduJUS7XkK' },
  { id: '12', name: 'Deep Space', description: 'Quietly observing the stars above.', price: 400, type: 'item', image: 'https://lh3.googleusercontent.com/d/162BlYf6hV0sRjlbCY_jbewP19bV0w9RI' },
];

interface MarketProps {
  balance: number;
  inventory: string[];
  onClose: () => void;
  onBuy: (item: MarketItem) => void;
  onApply: (itemId: string) => void;
}

export function Market({ balance, inventory, onClose, onBuy, onApply }: MarketProps) {
  const [activeTab, setActiveTab] = useState<'shop' | 'inventory'>('shop');

  const myItems = inventory.map(id => MARKET_ITEMS.find(item => item.id === id)).filter((item): item is MarketItem => !!item);

  return (
    <div className="fixed inset-0 bg-geo-heading/40 backdrop-blur-md z-[70] flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-geo-bg w-full max-w-6xl max-h-[90vh] rounded-[60px] border-[12px] border-white/60 soft-shadow overflow-hidden flex flex-col relative watercolor-bg"
      >
        {/* Decorative elements */}
        <div className="absolute top-40 right-[-50px] w-64 h-64 bg-geo-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-[-50px] w-64 h-64 bg-geo-leaf/10 rounded-full blur-3xl" />

        {/* Market Header */}
        <div className="p-10 border-b-4 border-white/40 bg-geo-yellow/40 backdrop-blur-sm relative z-10">
          <div className="flex justify-between items-center mb-8">
            <div className="bg-white/60 p-4 rounded-3xl border-2 border-geo-border wobbly-border-soft">
              <h2 className="text-4xl font-bold text-geo-heading font-serif italic flex items-center gap-4">
                 <div className="p-2 bg-geo-gold/20 rounded-xl"><ShoppingBagIcon /></div>
                 LumiPal Bazaar
              </h2>
              <p className="text-geo-text opacity-60 font-sans text-xs uppercase tracking-[0.2em] font-black mt-2">Magical treats and transformations!</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="bg-white px-8 py-5 rounded-full border-4 border-geo-yellow-border font-black text-geo-gold flex items-center gap-3 shadow-md text-2xl wobbly-border-soft">
                 <Sparkles className="w-8 h-8" /> {balance}
              </div>
              <button onClick={onClose} className="p-4 bg-white/40 hover:bg-white rounded-2xl border-2 border-geo-border transition-all hover:rotate-90 group shadow-sm">
                <X className="w-8 h-8 text-geo-heading group-hover:text-geo-gold" />
              </button>
            </div>
          </div>

          {/* Tab Switcher */}
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveTab('shop')}
              className={cn(
                "px-10 py-4 rounded-3xl flex items-center gap-3 font-black uppercase tracking-widest text-xs transition-all wobbly-border-soft border-4 transform",
                activeTab === 'shop' 
                  ? "bg-geo-gold text-white border-white shadow-xl scale-110 z-10" 
                  : "bg-white/60 text-geo-text hover:bg-white border-white/40 hover:border-geo-border opacity-70"
              )}
            >
              <ShoppingBag className="w-5 h-5" /> Shop
            </button>
            <button 
              onClick={() => setActiveTab('inventory')}
              className={cn(
                "px-10 py-4 rounded-3xl flex items-center gap-3 font-black uppercase tracking-widest text-xs transition-all wobbly-border-soft border-4 transform relative",
                activeTab === 'inventory' 
                  ? "bg-geo-gold text-white border-white shadow-xl scale-110 z-10" 
                  : "bg-white/60 text-geo-text hover:bg-white border-white/40 hover:border-geo-border opacity-70"
              )}
            >
              <Package className="w-5 h-5" /> My Items
              {inventory.length > 0 && (
                <span className="absolute -top-3 -right-3 bg-geo-gold text-white text-[10px] w-8 h-8 flex items-center justify-center rounded-full border-2 border-white shadow-lg animate-bounce font-black">
                  {inventory.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-10 bg-geo-bg">
          <AnimatePresence mode="wait">
            {activeTab === 'shop' ? (
              <motion.div 
                key="shop"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
              >
                {MARKET_ITEMS.map((item) => {
                  const isOwned = inventory.includes(item.id);
                  const canRebuy = item.id === '8'; // Pudding is multiple-purchase
                  const canAfford = balance >= item.price;
                  const alreadyHave = isOwned && !canRebuy;

                  return (
                    <MarketCard 
                      key={item.id} 
                      item={item} 
                      actionLabel={alreadyHave ? "Collected" : "Buy"}
                      actionDisabled={!canAfford && !alreadyHave}
                      actionIcon={alreadyHave ? <ShieldCheck className="w-6 h-6" /> : <Sparkles className="w-5 h-5" />}
                      onAction={() => !alreadyHave && onBuy(item)}
                      isOwned={alreadyHave}
                      balance={balance}
                    />
                  );
                })}
              </motion.div>
            ) : (
              <motion.div 
                key="inventory"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
              >
                {myItems.length > 0 ? (
                  myItems.map((item, idx) => (
                    <MarketCard 
                      key={`${item.id}-${idx}`} 
                      item={item} 
                      actionLabel="Apply"
                      actionIcon={<Wand2 className="w-5 h-5" />}
                      onAction={() => onApply(item.id)}
                      isInventory
                    />
                  ))
                ) : (
                  <div className="col-span-full flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-40">
                    <Package className="w-20 h-20" />
                    <p className="text-2xl font-serif italic text-geo-heading">Your inventory is empty...</p>
                    <SoftButton variant="secondary" onClick={() => setActiveTab('shop')}>
                      Go to Shop
                    </SoftButton>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

function MarketCard({ 
  item, 
  actionLabel, 
  onAction, 
  actionDisabled, 
  actionIcon,
  isOwned,
  isInventory,
  balance
}: { 
  item: MarketItem, 
  actionLabel: string, 
  onAction: () => void, 
  actionDisabled?: boolean,
  actionIcon?: React.ReactNode,
  isOwned?: boolean,
  isInventory?: boolean,
  balance?: number
}) {
  return (
    <motion.div 
      whileHover={{ y: -12, scale: 1.02 }}
      className={cn(
        "bg-white/40 p-8 rounded-[48px] border-[6px] border-white/60 soft-shadow flex flex-col items-center text-center space-y-6 transition-all relative overflow-hidden min-h-[580px] backdrop-blur-sm",
        isOwned && "opacity-60 grayscale-[0.5]"
      )}
    >
      {/* Image Container */}
      <div className="w-full aspect-[3/4] mb-2 p-4 bg-white/60 rounded-[32px] border-4 border border-geo-border/20 flex items-center justify-center relative group overflow-hidden wobbly-border-soft">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff_10%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-contain relative z-10 transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Decorative corner accents */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-geo-border opacity-20" />
        <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-geo-border opacity-20" />
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-geo-border opacity-20" />
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-geo-border opacity-20" />
      </div>

      <div className="space-y-3 flex-1 flex flex-col justify-center">
        <h4 className="font-bold text-geo-heading font-serif text-3xl">{item.name}</h4>
        <p className="text-base text-geo-text opacity-60 leading-relaxed font-medium px-4">{item.description}</p>
      </div>
      
      {!isInventory && (
        <div className={cn(
          "flex items-center gap-3 font-bold px-6 py-2.5 rounded-full border text-xl shadow-sm",
          (balance ?? 0) >= item.price ? "text-geo-gold bg-geo-yellow/40 border-geo-yellow-border" : "text-red-400 bg-red-50 border-red-200"
        )}>
          <Sparkles className="w-5 h-5" /> {item.price}
        </div>
      )}

      {isOwned ? (
        <div className="flex items-center gap-2 text-geo-leaf font-bold text-sm uppercase tracking-widest bg-geo-green/40 px-6 py-4 rounded-2xl w-full justify-center">
          {actionIcon} {actionLabel}
        </div>
      ) : (
        <SoftButton 
          variant={actionDisabled ? 'secondary' : 'accent'}
          size="lg"
          className={cn(
            "w-full text-xl h-16 rounded-2xl font-bold transition-all",
            actionDisabled && "opacity-50 cursor-not-allowed grayscale"
          )}
          disabled={actionDisabled}
          onClick={onAction}
        >
          <span className="flex items-center gap-2 justify-center">
            {actionIcon} {actionLabel}
          </span>
        </SoftButton>
      )}

      <div className="absolute top-6 right-6 z-20">
         {item.type === 'spell' ? <Wand2 className="w-8 h-8 text-geo-gold drop-shadow-sm" /> : <div className="text-xs uppercase font-black opacity-10 tracking-[0.3em] font-sans rotate-90 origin-right translate-x-2">{item.type}</div>}
      </div>
    </motion.div>
  );
}

function ShoppingBagIcon() {
    return (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-stone-700">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
    );
}
