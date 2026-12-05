import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, ShoppingBag, Lightning, Heart } from "@phosphor-icons/react";

export function QuickViewModal({ product, onClose, onAddToCart, onBuyNow }) {
  const [size, setSize] = useState(product?.sizes_available?.[0] || "M");
  const [imgIdx, setImgIdx] = useState(0);

  if (!product) return null;

  const images = [product.image_url_1, product.image_url_2].filter(Boolean);
  const savings = Math.max(0, product.mrp_inr - product.sale_price_inr);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-2"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-xs cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative aspect-[3/4] bg-neutral-100">
          <img
            src={images[imgIdx] || product.image_url_1}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          {images.length > 1 && (
            <div className="absolute bottom-3 left-3 flex gap-2">
              {images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`w-10 h-12 rounded-lg overflow-hidden border-2 cursor-pointer ${
                    imgIdx === i ? "border-[#B8731E]" : "border-white/70"
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between text-xs text-neutral-500 mb-1">
              <span>
                {product.category} · {product.sub_category}
              </span>
              <span className="inline-flex items-center gap-0.5 text-[#1E7E34] font-bold">
                {product.rating} <Star weight="fill" className="w-3 h-3" />
              </span>
            </div>
            <h3 className="font-editorial text-xl font-bold text-[#111111] mb-2">
              {product.title}
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed mb-4">
              {product.description}
            </p>

            <div className="flex items-baseline gap-2.5 mb-4">
              <span className="text-2xl font-bold tabular-nums text-[#111111]">
                ₹{product.sale_price_inr.toLocaleString("en-IN")}
              </span>
              <span className="text-sm text-neutral-400 line-through tabular-nums">
                ₹{product.mrp_inr.toLocaleString("en-IN")}
              </span>
              {savings > 0 && (
                <span
                  className="px-2 py-0.5 rounded text-xs font-bold text-white"
                  style={{ backgroundColor: "var(--badge-save)" }}
                >
                  Save ₹{savings}
                </span>
              )}
            </div>

            <div>
              <p className="text-xs font-bold uppercase text-neutral-500 mb-2">
                Select Size
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes_available.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSize(sz)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      size === sz
                        ? "bg-[#111111] text-white border-[#111111]"
                        : "bg-neutral-50 text-neutral-700 border-black/15"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <button
              onClick={() => {
                onAddToCart(product, size);
                onClose();
              }}
              className="py-3 rounded-xl border border-[#111111] text-[#111111] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
            <button
              onClick={() => {
                onBuyNow(product, size);
                onClose();
              }}
              className="py-3 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: "var(--brand-primary)" }}
            >
              <Lightning weight="fill" className="w-4 h-4" />
              Buy Now
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function WishlistDrawer({
  isOpen,
  onClose,
  items,
  onToggleWishlist,
  onAddToCart,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-w-sm bg-[#FAF9F6] h-full flex flex-col shadow-2xl"
          >
            <div className="px-5 py-4 bg-white border-b border-black/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart weight="fill" className="w-5 h-5 text-red-500" />
                <h3 className="font-editorial text-lg font-bold">
                  Wishlist ({items.length})
                </h3>
              </div>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-neutral-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <p className="text-center text-sm text-neutral-500 py-16">
                  Tap the heart icon on any product to save it here.
                </p>
              ) : (
                items.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white p-3 rounded-xl border border-black/8 flex gap-3"
                  >
                    <img
                      src={p.image_url_1}
                      alt={p.title}
                      className="w-16 h-20 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#111111] line-clamp-1">
                          {p.title}
                        </p>
                        <p className="text-sm font-bold tabular-nums mt-0.5">
                          ₹{p.sale_price_inr}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            onAddToCart(p, p.sizes_available?.[0] || "M");
                            onClose();
                          }}
                          className="px-3 py-1.5 rounded-lg text-[11px] font-bold text-white cursor-pointer"
                          style={{ backgroundColor: "var(--brand-dark)" }}
                        >
                          Move to Bag
                        </button>
                        <button
                          onClick={() => onToggleWishlist(p.id)}
                          className="text-[11px] text-neutral-500 hover:text-red-500 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
