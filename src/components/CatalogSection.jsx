import React, { useState, useMemo } from "react";
import { SlidersHorizontal, X, ArrowCounterClockwise } from "@phosphor-icons/react";
import ProductCard, { ProductSkeleton } from "./ProductCard";

const ALL_CATEGORIES = ["Men", "Female", "Kids", "New Launch"];
const ALL_SUB_CATEGORIES = [
  "T-Shirts",
  "Shirts",
  "Polos",
  "Activewear",
  "Jeans",
  "Plus-Size",
  "Western Dresses",
  "Tops",
  "Ethnic Wear",
  "Nightwear",
  "Co-ord Sets",
  "Boys & Girls Sets",
  "Frocks",
  "Casual Wear",
];
const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "3XL+"];
const DISCOUNT_OPTIONS = [
  { label: "All Discounts", value: 0 },
  { label: "10% or more", value: 10 },
  { label: "25% or more", value: 25 },
  { label: "50% or more", value: 50 },
];
const SORT_OPTIONS = [
  { id: "popularity", label: "Popularity" },
  { id: "newest", label: "Newest First" },
  { id: "price_asc", label: "Price: Low to High" },
  { id: "price_desc", label: "Price: High to Low" },
  { id: "discount", label: "Discount" },
];

export default function CatalogSection({
  products,
  loading,
  activeCategory,
  onSelectCategory,
  searchQuery,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onQuickView,
}) {
  const [selectedSubCats, setSelectedSubCats] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [maxPrice, setMaxPrice] = useState(4999);
  const [minDiscount, setMinDiscount] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("popularity");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const toggleSubCat = (sub) => {
    setSelectedSubCats((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]
    );
  };

  const toggleSize = (sz) => {
    setSelectedSizes((prev) =>
      prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]
    );
  };

  const resetFilters = () => {
    onSelectCategory("All");
    setSelectedSubCats([]);
    setSelectedSizes([]);
    setMaxPrice(4999);
    setMinDiscount(0);
    setInStockOnly(false);
    setSortBy("popularity");
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Search filter
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.sub_category.toLowerCase().includes(q) ||
          p.sizes_available.some((s) => s.toLowerCase() === q)
      );
    }

    // Category filter
    if (activeCategory && activeCategory !== "All") {
      if (activeCategory === "Combos") {
        list = list.filter((p) => p.is_combo || p.discount_percent >= 45);
      } else if (activeCategory === "New Launch") {
        list = list.filter(
          (p) => p.is_new_launch || p.category === "New Launch"
        );
      } else {
        list = list.filter((p) => p.category === activeCategory);
      }
    }

    // Sub-category filter
    if (selectedSubCats.length > 0) {
      list = list.filter((p) => selectedSubCats.includes(p.sub_category));
    }

    // Size filter
    if (selectedSizes.length > 0) {
      list = list.filter((p) =>
        p.sizes_available.some((s) => selectedSizes.includes(s))
      );
    }

    // Price range filter
    list = list.filter((p) => p.sale_price_inr <= maxPrice);

    // Discount filter
    if (minDiscount > 0) {
      list = list.filter((p) => p.discount_percent >= minDiscount);
    }

    // In stock toggle
    if (inStockOnly) {
      list = list.filter((p) => p.stock_qty > 0);
    }

    // Sort
    if (sortBy === "popularity") {
      list.sort((a, b) => Number(b.is_bestseller) - Number(a.is_bestseller) || b.rating - a.rating);
    } else if (sortBy === "newest") {
      list.sort((a, b) => Number(b.is_new_launch) - Number(a.is_new_launch));
    } else if (sortBy === "price_asc") {
      list.sort((a, b) => a.sale_price_inr - b.sale_price_inr);
    } else if (sortBy === "price_desc") {
      list.sort((a, b) => b.sale_price_inr - a.sale_price_inr);
    } else if (sortBy === "discount") {
      list.sort((a, b) => b.discount_percent - a.discount_percent);
    }

    return list;
  }, [
    products,
    searchQuery,
    activeCategory,
    selectedSubCats,
    selectedSizes,
    maxPrice,
    minDiscount,
    inStockOnly,
    sortBy,
  ]);

  const filterPanelJsx = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-sm uppercase tracking-wider text-[#111111]">
          Filters
        </h3>
        <button
          onClick={resetFilters}
          className="inline-flex items-center gap-1 text-xs font-semibold hover:underline cursor-pointer"
          style={{ color: "var(--brand-primary)" }}
        >
          <ArrowCounterClockwise className="w-3 h-3" />
          Clear All
        </button>
      </div>

      {/* Category */}
      <div className="border-t border-black/8 pt-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
          Category
        </h4>
        <div className="space-y-2">
          {["All", ...ALL_CATEGORIES, "Combos"].map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-2.5 text-sm cursor-pointer"
            >
              <input
                type="radio"
                name="catalog-category"
                checked={activeCategory === cat}
                onChange={() => onSelectCategory(cat)}
                className="accent-[#B8731E] w-4 h-4"
              />
              <span className={activeCategory === cat ? "font-semibold text-[#111111]" : "text-neutral-700"}>
                {cat === "Combos" ? "Combos & Offers" : cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Sub-Categories */}
      <div className="border-t border-black/8 pt-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
          Sub-Category
        </h4>
        <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
          {ALL_SUB_CATEGORIES.map((sub) => (
            <label
              key={sub}
              className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedSubCats.includes(sub)}
                onChange={() => toggleSubCat(sub)}
                className="accent-[#B8731E] w-3.5 h-3.5 rounded"
              />
              <span>{sub}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Size Pills */}
      <div className="border-t border-black/8 pt-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
          Size
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {ALL_SIZES.map((sz) => (
            <button
              key={sz}
              onClick={() => toggleSize(sz)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                selectedSizes.includes(sz)
                  ? "bg-[#111111] text-white border-[#111111]"
                  : "bg-white text-neutral-700 border-black/15 hover:border-black/40"
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="border-t border-black/8 pt-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
            Max Price
          </h4>
          <span className="text-xs font-bold tabular-nums text-[#111111]">
            ₹199 – ₹{maxPrice.toLocaleString("en-IN")}
          </span>
        </div>
        <input
          type="range"
          min={199}
          max={4999}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#B8731E] cursor-pointer"
        />
      </div>

      {/* Discount Filter */}
      <div className="border-t border-black/8 pt-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
          Discount
        </h4>
        <div className="space-y-1.5">
          {DISCOUNT_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700 cursor-pointer"
            >
              <input
                type="radio"
                name="discount-filter"
                checked={minDiscount === opt.value}
                onChange={() => setMinDiscount(opt.value)}
                className="accent-[#B8731E]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Stock Toggle */}
      <div className="border-t border-black/8 pt-4">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm font-semibold text-[#111111]">
            In Stock Only
          </span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-[#B8731E] w-4 h-4"
          />
        </label>
      </div>
    </div>
  );

  return (
    <section id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Header + Mobile Filter Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p
            className="text-xs font-bold uppercase tracking-widest mb-1"
            style={{ color: "var(--brand-primary)" }}
          >
            Complete Collection
          </p>
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#111111]">
            {activeCategory === "All"
              ? "All Clothing & Styles"
              : activeCategory === "Combos"
              ? "Combos & Value Offers"
              : `${activeCategory} Collection`}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1 tabular-nums">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        <button
          onClick={() => setMobileFilterOpen(true)}
          className="lg:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-black/15 bg-white text-sm font-semibold text-[#111111]"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters &amp; Sort
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
        {/* Desktop Left Filter Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 bg-white rounded-2xl border border-black/8 p-5 sticky top-36">
          {filterPanelJsx}
        </aside>

        {/* Right Catalog Content */}
        <div className="flex-1 w-full">
          {/* Flipkart-Style Sort Bar */}
          <div className="bg-white rounded-xl border border-black/8 px-4 py-2.5 mb-5 flex items-center gap-3 overflow-x-auto no-scrollbar">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 shrink-0">
              Sort By:
            </span>
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSortBy(opt.id)}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  sortBy === opt.id
                    ? "text-white"
                    : "text-neutral-700 hover:bg-neutral-100"
                }`}
                style={
                  sortBy === opt.id
                    ? { backgroundColor: "var(--brand-dark)" }
                    : undefined
                }
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-black/8 p-12 text-center">
              <p className="font-editorial text-xl font-bold text-[#111111] mb-2">
                No matching products found
              </p>
              <p className="text-sm text-neutral-500 mb-5">
                Try clearing a few filters or searching a different keyword.
              </p>
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-full text-sm font-semibold text-white cursor-pointer"
                style={{ backgroundColor: "var(--brand-primary)" }}
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
              {filteredProducts.map((product) => (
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
          )}
        </div>
      </div>

      {/* Mobile Bottom Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end bg-black/50 backdrop-blur-xs">
          <div className="bg-[#FAF9F6] rounded-t-3xl max-h-[85vh] overflow-y-auto p-5">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-black/10">
              <span className="font-editorial text-lg font-bold">
                Filter Catalog
              </span>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-2 rounded-full hover:bg-black/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanelJsx}
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full mt-6 py-3 rounded-xl text-white font-bold text-sm"
              style={{ backgroundColor: "var(--brand-dark)" }}
            >
              Apply Filters ({filteredProducts.length} items)
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
