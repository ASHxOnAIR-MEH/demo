import React, { useState } from "react";
import { Heart, Star, ShoppingBag, Lightning } from "@phosphor-icons/react";

export function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-black/5 overflow-hidden animate-pulse">
      <div className="aspect-[3/4] bg-neutral-200" />
      <div className="p-3.5 space-y-2.5">
        <div className="h-3 bg-neutral-200 rounded w-1/3" />
        <div className="h-4 bg-neutral-200 rounded w-5/6" />
        <div className="flex gap-1.5">
          <div className="h-6 w-8 bg-neutral-200 rounded" />
          <div className="h-6 w-8 bg-neutral-200 rounded" />
          <div className="h-6 w-8 bg-neutral-200 rounded" />
        </div>
        <div className="h-5 bg-neutral-200 rounded w-1/2" />
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="h-9 bg-neutral-200 rounded-lg" />
          <div className="h-9 bg-neutral-200 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onQuickView,
}) {
  const [selectedSize, setSelectedSize] = useState(
    product.sizes_available?.[0] || "M"
  );
  const [hovered, setHovered] = useState(false);

  const savings = Math.max(0, product.mrp_inr - product.sale_price_inr);
  const outOfStock = product.stock_qty <= 0;

  return (
    <div
      className="group bg-white rounded-2xl border border-black/8 overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-lg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* 3:4 Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
        <button
          onClick={() => onQuickView?.(product)}
          className="block w-full h-full cursor-pointer"
          aria-label={`View ${product.title}`}
        >
          <img
            src={
              hovered && product.image_url_2
                ? product.image_url_2
                : product.image_url_1
            }
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        </button>

        {/* Top-Left Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
          {product.discount_percent > 0 && (
            <span
              className="px-2 py-0.5 rounded-md text-[11px] font-bold text-white shadow-xs tabular-nums"
              style={{ backgroundColor: "var(--badge-save)" }}
            >
              {product.discount_percent}% OFF
            </span>
          )}
          {product.is_new_launch && (
            <span
              className="px-2 py-0.5 rounded-md text-[10px] font-bold text-white uppercase tracking-wider shadow-xs"
              style={{ backgroundColor: "var(--brand-primary)" }}
            >
              New
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          onClick={() => onToggleWishlist(product.id)}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-xs hover:scale-110 transition-transform cursor-pointer"
          aria-label="Toggle Wishlist"
        >
          <Heart
            weight={isWishlisted ? "fill" : "regular"}
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? "text-red-500" : "text-neutral-700"
            }`}
          />
        </button>

        {outOfStock && (
          <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
            <span className="px-3 py-1 rounded-full bg-white text-[#111111] text-xs font-bold uppercase tracking-wider">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-medium text-neutral-500 uppercase tracking-wide">
              {product.category} · {product.sub_category}
            </span>
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#1E7E34]/10 text-[#1E7E34] text-[11px] font-bold tabular-nums">
              {product.rating.toFixed(1)}
              <Star weight="fill" className="w-3 h-3" />
            </span>
          </div>

          <button
            onClick={() => onQuickView?.(product)}
            className="text-left font-semibold text-sm text-[#111111] leading-snug line-clamp-2 hover:text-[#B8731E] transition-colors cursor-pointer"
          >
            {product.title}
          </button>

          {/* Quick-Select Size Pills */}
          <div className="flex flex-wrap items-center gap-1 mt-2">
            {product.sizes_available.map((sz) => (
              <button
                key={sz}
                onClick={() => setSelectedSize(sz)}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold border transition-colors cursor-pointer ${
                  selectedSize === sz
                    ? "bg-[#111111] text-white border-[#111111]"
                    : "bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-neutral-400"
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        <div>
          {/* Pricing Row */}
          <div className="flex flex-wrap items-baseline gap-2 mb-2.5">
            <span className="text-base sm:text-lg font-bold text-[#111111] tabular-nums">
              ₹{product.sale_price_inr.toLocaleString("en-IN")}
            </span>
            {product.mrp_inr > product.sale_price_inr && (
              <span className="text-xs text-neutral-400 line-through tabular-nums">
                ₹{product.mrp_inr.toLocaleString("en-IN")}
              </span>
            )}
            {savings > 0 && (
              <span
                className="text-[11px] font-bold px-1.5 py-0.5 rounded tabular-nums text-white"
                style={{ backgroundColor: "var(--badge-save)" }}
              >
                Save ₹{savings.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              disabled={outOfStock}
              onClick={() => onAddToCart(product, selectedSize)}
              className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg border border-[#111111] text-[#111111] text-xs font-bold hover:bg-[#111111] hover:text-white transition-colors disabled:opacity-40 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add to Cart
            </button>
            <button
              disabled={outOfStock}
              onClick={() => onBuyNow(product, selectedSize)}
              className="flex items-center justify-center gap-1 py-2 px-2.5 rounded-lg text-white text-xs font-bold transition-opacity hover:opacity-90 disabled:opacity-40 cursor-pointer"
              style={{ backgroundColor: "var(--brand-primary)" }}
            >
              <Lightning weight="fill" className="w-3.5 h-3.5" />
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
