import React, { useState, useEffect, useRef } from "react";
import {
  MagnifyingGlass,
  Heart,
  ShoppingBag,
  Sparkle,
  Tag,
  TShirt,
  Dress,
  Baby,
  X,
  ArrowRight,
  List,
} from "@phosphor-icons/react";
import brandConfig from "../config/brandConfig";

const QUICK_CATEGORIES = [
  {
    id: "New Launch",
    label: "New Launch",
    sub: "Fresh Drops",
    badge: "NEW",
    icon: Sparkle,
  },
  {
    id: "Men",
    label: "Men",
    sub: "Tees, Shirts, Polos, Jeans",
    icon: TShirt,
  },
  {
    id: "Female",
    label: "Female",
    sub: "Dresses, Tops, Ethnic, Co-ords",
    icon: Dress,
  },
  {
    id: "Kids",
    label: "Kids",
    sub: "Sets, Tees, Frocks",
    icon: Baby,
  },
  {
    id: "Combos",
    label: "Combos & Offers",
    sub: "Value Packs Up to 50% OFF",
    icon: Tag,
  },
];

export default function Header({
  products,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenPitchModal,
  onSelectProduct,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const suggestions = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.sub_category.toLowerCase().includes(q) ||
          p.sizes_available.some((s) => s.toLowerCase() === q)
      )
      .slice(0, 6);
  }, [searchQuery, products]);

  const handleNavClick = (cat) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
    const el = document.getElementById("catalog-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Optional Top Demo Pitch Ribbon */}
      {brandConfig.demoPitch.enabled && (
        <div
          className="text-white text-xs sm:text-sm py-2 px-4 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-center"
          style={{ backgroundColor: "var(--brand-dark)" }}
        >
          <span className="opacity-95 font-medium">
            {brandConfig.demoPitch.ribbonText}
          </span>
          <button
            onClick={onOpenPitchModal}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white transition-transform hover:scale-105 cursor-pointer"
            style={{ backgroundColor: "var(--brand-primary)" }}
          >
            {brandConfig.demoPitch.badgeText}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Infinite Announcement Marquee Bar */}
      <div
        className="overflow-hidden border-b border-black/10 py-2 text-xs font-medium tracking-wide uppercase"
        style={{ backgroundColor: "#F3EFE6", color: "var(--brand-dark)" }}
      >
        <div className="animate-marquee">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center shrink-0">
              {brandConfig.announcementItems.map((item, idx) => (
                <span key={`${loop}-${idx}`} className="mx-6 flex items-center gap-6">
                  <span>{item}</span>
                  <span style={{ color: "var(--brand-primary)" }}>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Main Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#FAF9F6]/90 backdrop-blur-md shadow-sm border-black/10"
            : "bg-[#FAF9F6] border-black/5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
            {/* Left: Mobile Menu + Brand Logo */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-black/5"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <List className="w-5 h-5" />}
              </button>

              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex items-center gap-2.5 group"
              >
                <span
                  className="px-2.5 py-1.5 rounded-md text-[11px] font-bold tracking-widest text-white uppercase shadow-xs"
                  style={{ backgroundColor: "var(--brand-dark)" }}
                >
                  {brandConfig.logoBadgeText}
                </span>
                <div className="hidden sm:flex flex-col leading-tight">
                  <span className="font-editorial font-bold text-lg tracking-tight text-[#111111]">
                    {brandConfig.brandName}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-neutral-500">
                    Official Storefront Demo
                  </span>
                </div>
              </a>
            </div>

            {/* Center: Flipkart-Style Search Bar with Live Autocomplete */}
            <div ref={searchRef} className="relative flex-1 max-w-xl">
              <div className="relative flex items-center">
                <MagnifyingGlass className="w-4 h-4 text-neutral-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search shirts, dresses, kids sets, sizes (M, XL)..."
                  className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-black/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8731E]/40 focus:border-[#B8731E] transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearchChange("")}
                    className="absolute right-3 text-neutral-400 hover:text-neutral-700"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Live Autocomplete Dropdown */}
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-xl shadow-xl border border-black/10 overflow-hidden z-50">
                  {suggestions.length > 0 ? (
                    <div className="divide-y divide-neutral-100">
                      {suggestions.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            setSearchFocused(false);
                            onSelectProduct(item);
                          }}
                          className="w-full flex items-center gap-3 p-3 hover:bg-[#FAF9F6] text-left transition-colors cursor-pointer"
                        >
                          <img
                            src={item.image_url_1}
                            alt={item.title}
                            className="w-11 h-14 object-cover rounded-md shrink-0 bg-neutral-100"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[#111111] truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-neutral-500">
                              {item.category} · {item.sub_category} · Sizes:{" "}
                              {item.sizes_available.join(", ")}
                            </p>
                          </div>
                          <span className="text-sm font-bold tabular-nums text-[#111111]">
                            ₹{item.sale_price_inr}
                          </span>
                        </button>
                      ))}
                      <button
                        onClick={() => {
                          setSearchFocused(false);
                          const el = document.getElementById("catalog-section");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="w-full py-2.5 text-xs font-semibold text-center hover:bg-neutral-50 cursor-pointer"
                        style={{ color: "var(--brand-primary)" }}
                      >
                        View all results in catalog →
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 text-sm text-neutral-500 text-center">
                      No items matching "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right: Category Links, Wishlist & Cart */}
            <div className="flex items-center gap-1 sm:gap-3 shrink-0">
              <nav className="hidden lg:flex items-center gap-5 mr-2 text-sm font-medium">
                {["Men", "Female", "Kids", "New Launch"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleNavClick(cat)}
                    className={`relative py-1 transition-colors cursor-pointer ${
                      activeCategory === cat
                        ? "font-semibold text-[#111111]"
                        : "text-neutral-600 hover:text-[#111111]"
                    }`}
                  >
                    {cat}
                    {cat === "New Launch" && (
                      <span
                        className="ml-1.5 px-1.5 py-0.5 text-[9px] font-bold text-white rounded uppercase"
                        style={{ backgroundColor: "var(--brand-primary)" }}
                      >
                        New
                      </span>
                    )}
                  </button>
                ))}
              </nav>

              <button
                onClick={onOpenWishlist}
                className="relative p-2 rounded-full hover:bg-black/5 transition-colors cursor-pointer"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5 text-[#111111]" />
                {wishlistCount > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] font-bold text-white flex items-center justify-center tabular-nums"
                    style={{ backgroundColor: "var(--brand-primary)" }}
                  >
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                onClick={onOpenCart}
                className="relative flex items-center gap-2 px-3 py-2 rounded-full text-white text-sm font-semibold transition-transform active:scale-95 cursor-pointer"
                style={{ backgroundColor: "var(--brand-dark)" }}
                aria-label="Open Cart"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Cart</span>
                <span
                  className="px-1.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums text-white"
                  style={{ backgroundColor: "var(--brand-primary)" }}
                >
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Nav Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-3 border-t border-black/10 flex flex-wrap gap-2">
              {["All", "Men", "Female", "Kids", "New Launch", "Combos"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleNavClick(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                    activeCategory === cat
                      ? "bg-[#111111] text-white border-[#111111]"
                      : "bg-white text-[#111111] border-black/15"
                  }`}
                >
                  {cat === "Combos" ? "Combos & Offers" : cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Flipkart-Style Quick Category Strip */}
        <div className="border-t border-black/5 bg-white/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-3 overflow-x-auto no-scrollbar">
            {QUICK_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleNavClick(cat.id)}
                  className={`shrink-0 flex items-center gap-2.5 px-3.5 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                    isActive
                      ? "border-[#B8731E] bg-[#FAF9F6] shadow-xs"
                      : "border-black/10 bg-white hover:border-black/25"
                  }`}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: isActive ? "var(--brand-primary)" : "#F3EFE6",
                      color: isActive ? "#FFFFFF" : "var(--brand-dark)",
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#111111]">
                        {cat.label}
                      </span>
                      {cat.badge && (
                        <span
                          className="px-1.5 py-0.2 rounded text-[9px] font-bold text-white uppercase"
                          style={{ backgroundColor: "var(--badge-save)" }}
                        >
                          {cat.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-neutral-500 hidden sm:block">
                      {cat.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </header>
    </>
  );
}
