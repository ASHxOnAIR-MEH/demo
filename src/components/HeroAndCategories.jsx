import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CaretLeft,
  CaretRight,
  Truck,
  ArrowsClockwise,
  Money,
} from "@phosphor-icons/react";
import brandConfig from "../config/brandConfig";
import { HERO_SLIDES } from "../data/seedData";

const CATEGORY_CARDS = [
  {
    id: "Men",
    title: "Men",
    subtitle: "Tees, Linen Shirts, Polos & Denim",
    image:
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "Female",
    title: "Female",
    subtitle: "Dresses, Co-ords, Ethnic & Tops",
    image:
      "https://images.unsplash.com/photo-1483985988655-7193723779e8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "Kids",
    title: "Kids",
    subtitle: "Organic Sets, Frocks & Everyday Tees",
    image:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "New Launch",
    title: "New Launch",
    subtitle: "Fresh Weekly Editorial Drops",
    badge: "NEW DROP",
    image:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80",
  },
];

export default function HeroAndCategories({ onSelectCategory }) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const headline = currentSlide.headline.replace(
    "YOUR BRAND NAME",
    brandConfig.brandName
  );

  const scrollToCatalog = (cat) => {
    onSelectCategory(cat);
    const el = document.getElementById("catalog-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* 1. HERO BANNER SLIDER */}
      <section className="relative overflow-hidden bg-[#111111] text-white">
        <div className="relative h-[460px] sm:h-[540px] lg:h-[600px] w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0.35, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <img
                src={currentSlide.image}
                alt={headline}
                className="w-full h-full object-cover object-center opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <motion.div
              key={`text-${currentSlide.id}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-xl"
            >
              <span
                className="inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase mb-4 text-white"
                style={{ backgroundColor: "var(--brand-primary)" }}
              >
                {currentSlide.eyebrow}
              </span>
              <h1 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-4">
                {headline}
              </h1>
              <p className="text-sm sm:text-base text-neutral-200 leading-relaxed mb-7">
                {currentSlide.subheadline}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => scrollToCatalog(currentSlide.targetCategory)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer"
                  style={{ backgroundColor: "var(--brand-primary)" }}
                >
                  {currentSlide.ctaText}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToCatalog("All")}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-white/10 hover:bg-white/20 backdrop-blur-xs border border-white/25 text-white transition-colors cursor-pointer"
                >
                  Browse All Styles
                </button>
              </div>
            </motion.div>
          </div>

          {/* Slider Controls */}
          <button
            onClick={() =>
              setSlideIdx(
                (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
              )
            }
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 items-center justify-center text-white transition-colors cursor-pointer"
            aria-label="Previous slide"
          >
            <CaretLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() =>
              setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)
            }
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 items-center justify-center text-white transition-colors cursor-pointer"
            aria-label="Next slide"
          >
            <CaretRight className="w-5 h-5" />
          </button>
        </div>

        {/* Trust Strip */}
        <div className="bg-[#1A1A1A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs sm:text-sm text-neutral-200">
            <div className="flex items-center justify-center gap-2">
              <Money className="w-4 h-4 text-[#B8731E]" />
              <span>Cash on Delivery Available</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Truck className="w-4 h-4 text-[#B8731E]" />
              <span>Fast Pan-India Delivery (Free above ₹{brandConfig.freeShippingThresholdInr})</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <ArrowsClockwise className="w-4 h-4 text-[#B8731E]" />
              <span>7-Day Easy Size Exchange</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8"
        >
          <div>
            <p
              className="text-xs font-bold uppercase tracking-widest mb-1"
              style={{ color: "var(--brand-primary)" }}
            >
              Curated Collections
            </p>
            <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#111111]">
              Shop by Category
            </h2>
          </div>
          <p className="text-sm text-neutral-500">
            {brandConfig.tagline}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORY_CARDS.map((card, idx) => (
            <motion.button
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onClick={() => scrollToCatalog(card.id)}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden text-left shadow-sm bg-neutral-200 cursor-pointer"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              {card.badge && (
                <span
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider"
                  style={{ backgroundColor: "var(--brand-primary)" }}
                >
                  {card.badge}
                </span>
              )}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-editorial text-xl sm:text-2xl font-bold">
                  {card.title}
                </h3>
                <p className="text-xs text-neutral-200 mt-0.5 line-clamp-1">
                  {card.subtitle}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold mt-2 text-[#F3D19E] group-hover:translate-x-1 transition-transform">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    </>
  );
}
