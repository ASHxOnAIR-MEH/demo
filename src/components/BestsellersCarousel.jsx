import React, { useState } from "react";
import { motion } from "framer-motion";
import ProductCard, { ProductSkeleton } from "./ProductCard";

const TABS = ["All", "Men", "Female", "Kids", "New Launch"];

export default function BestsellersCarousel({
  products,
  loading,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onQuickView,
}) {
  const [activeTab, setActiveTab] = useState("All");

  const bestsellers = products.filter((p) => p.is_bestseller);
  const filtered =
    activeTab === "All"
      ? bestsellers.slice(0, 8)
      : activeTab === "New Launch"
      ? products.filter((p) => p.is_new_launch || p.category === "New Launch")
      : products.filter((p) => p.category === activeTab).slice(0, 4);

  return (
    <section className="bg-white border-y border-black/5 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <p
              className="text-xs font-bold uppercase tracking-widest mb-1"
              style={{ color: "var(--brand-primary)" }}
            >
              Most Loved Styles
            </p>
            <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#111111]">
              Bestsellers &amp; Trending Drops
            </h2>
          </div>

          {/* Filterable Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab
                    ? "bg-[#111111] text-white shadow-xs"
                    : "bg-[#FAF9F6] text-neutral-700 hover:bg-neutral-200/70"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <ProductSkeleton key={i} />)
            : filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onBuyNow={onBuyNow}
                  onQuickView={onQuickView}
                />
              ))}
        </div>
      </div>
    </section>
  );
}
