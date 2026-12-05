import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  ShareNetwork,
  Lightning,
  WhatsappLogo,
  CaretDown,
  CheckCircle,
  CrownSimple,
} from "@phosphor-icons/react";
import brandConfig from "../config/brandConfig";
import { CUSTOMER_REVIEWS, FAQ_ITEMS } from "../data/seedData";

export default function ReelsAndCommunity({ reels, products, onBuyNow }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [vipPhone, setVipPhone] = useState("");
  const [vipJoined, setVipJoined] = useState(false);

  const handleVipSubmit = (e) => {
    e.preventDefault();
    if (!vipPhone.trim()) return;
    setVipJoined(true);
    setVipPhone("");
  };

  const shareReelOnWhatsApp = (reel, product) => {
    const text = encodeURIComponent(
      `Check out ${product ? product.title : reel.caption} on ${brandConfig.brandName}! Price: ₹${product ? product.sale_price_inr : ""}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* 4. "WATCH & BUY" VERTICAL REELS CAROUSEL */}
      <section className="bg-[#111111] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p
                className="text-xs font-bold uppercase tracking-widest mb-1"
                style={{ color: "var(--brand-primary)" }}
              >
                Shop In Motion
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl font-bold">
                Watch &amp; Buy Reels
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400">
              Tap any reel to shop the exact look instantly
            </p>
          </div>

          <div className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-2">
            {reels.map((reel) => {
              const linked = products.find(
                (p) => p.id === reel.linked_product_id
              );
              return (
                <div
                  key={reel.reel_id}
                  className="shrink-0 w-64 sm:w-72 aspect-[9/16] relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 group"
                >
                  <img
                    src={reel.thumbnail_url}
                    alt={reel.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />

                  {/* Top Controls */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-xs text-[11px] font-semibold">
                      <Play weight="fill" className="w-3 h-3" />
                      Reel
                    </span>
                    <button
                      onClick={() => shareReelOnWhatsApp(reel, linked)}
                      className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-xs flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
                      title="Share on WhatsApp"
                    >
                      <ShareNetwork className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Center Play Pulse */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center border border-white/30">
                      <Play weight="fill" className="w-5 h-5 text-white ml-0.5" />
                    </div>
                  </div>

                  {/* Floating Product Card */}
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md text-[#111111] rounded-xl p-3 shadow-lg">
                    <p className="text-[11px] text-neutral-500 line-clamp-1 mb-1">
                      {reel.caption}
                    </p>
                    {linked ? (
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate">
                            {linked.title}
                          </p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="text-sm font-bold tabular-nums">
                              ₹{linked.sale_price_inr}
                            </span>
                            <span
                              className="px-1.5 py-0.2 rounded text-[10px] font-bold text-white"
                              style={{ backgroundColor: "var(--badge-save)" }}
                            >
                              {linked.discount_percent}% OFF
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            onBuyNow(linked, linked.sizes_available?.[0] || "M")
                          }
                          className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold text-white cursor-pointer"
                          style={{ backgroundColor: "var(--brand-primary)" }}
                        >
                          <Lightning weight="fill" className="w-3.5 h-3.5" />
                          Buy Now
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CUSTOMER REVIEWS & WHATSAPP COMMUNITY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-1"
            style={{ color: "var(--brand-primary)" }}
          >
            Customer Lounge
          </p>
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#111111]">
            Loved by Shoppers Across India
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {CUSTOMER_REVIEWS.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-[#E7F8EC] border border-[#1E7E34]/15 rounded-2xl p-5 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#1E7E34] text-white text-xs font-bold flex items-center justify-center">
                      {rev.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#111111]">
                        {rev.name}
                      </p>
                      <p className="text-[11px] text-neutral-600">{rev.city}</p>
                    </div>
                  </div>
                  <span className="text-[11px] text-neutral-500">
                    {rev.time} ✓✓
                  </span>
                </div>
                <p className="text-sm text-neutral-800 leading-relaxed mb-3">
                  "{rev.message}"
                </p>
              </div>
              <div className="pt-2 border-t border-black/5 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#1E7E34]">
                  Verified Buyer · {rev.product}
                </span>
                <span>★★★★★</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* VIP Drop Alerts Opt-In Bar */}
        <div
          className="rounded-2xl p-6 sm:p-8 text-white flex flex-col lg:flex-row items-center justify-between gap-6"
          style={{ backgroundColor: "var(--brand-dark)" }}
        >
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F3D19E] mb-1">
              <CrownSimple weight="fill" className="w-3.5 h-3.5" />
              WhatsApp VIP Club
            </div>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold">
              Join {brandConfig.brandName} VIP Drop Alerts
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 mt-1">
              Get early access to New Launches, Restocks &amp; Exclusive Combo Offers.
            </p>
          </div>

          {vipJoined ? (
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1E7E34] text-white text-sm font-semibold">
              <CheckCircle weight="fill" className="w-4 h-4" />
              You're on the VIP WhatsApp Drop List!
            </div>
          ) : (
            <form
              onSubmit={handleVipSubmit}
              className="flex flex-col sm:flex-row w-full lg:w-auto gap-2.5"
            >
              <input
                type="tel"
                required
                value={vipPhone}
                onChange={(e) => setVipPhone(e.target.value)}
                placeholder="Enter WhatsApp Number (+91)"
                className="px-4 py-3 rounded-xl bg-white text-[#111111] text-sm w-full sm:w-64 focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl text-sm font-bold text-white whitespace-nowrap cursor-pointer"
                style={{ backgroundColor: "var(--brand-primary)" }}
              >
                Join VIP Alerts
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="bg-white border-t border-black/5 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p
              className="text-xs font-bold uppercase tracking-widest mb-1"
              style={{ color: "var(--brand-primary)" }}
            >
              Got Questions?
            </p>
            <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#111111]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-black/10 rounded-xl overflow-hidden bg-[#FAF9F6]"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-semibold text-sm sm:text-base text-[#111111] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <CaretDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm text-neutral-600 leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <a
              href={`https://wa.me/${brandConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                `Hi ${brandConfig.brandName}, I have a question about an order.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E7E34] text-white text-sm font-bold hover:opacity-95 transition-opacity"
            >
              <WhatsappLogo weight="fill" className="w-4 h-4" />
              Chat on WhatsApp ({brandConfig.contact.phoneDisplay})
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
