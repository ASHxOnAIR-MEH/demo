import React, { useState, useEffect } from "react";
import brandConfig from "./config/brandConfig";
import { fetchStoreCatalog } from "./services/googleDb";
import Header from "./components/Header";
import HeroAndCategories from "./components/HeroAndCategories";
import BestsellersCarousel from "./components/BestsellersCarousel";
import CatalogSection from "./components/CatalogSection";
import ReelsAndCommunity from "./components/ReelsAndCommunity";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import PitchModal from "./components/PitchModal";
import { QuickViewModal, WishlistDrawer } from "./components/QuickViewAndWishlist";

export default function App() {
  const [products, setProducts] = useState([]);
  const [reels, setReels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wl_cart") || "[]");
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wl_wishlist") || "[]");
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [pitchOpen, setPitchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toast, setToast] = useState("");

  // Inject CSS variables from brandConfig.js for instant client theme swapping
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--brand-primary", brandConfig.theme.brandPrimary);
    root.setProperty("--brand-primary-hover", brandConfig.theme.brandPrimaryHover);
    root.setProperty("--brand-dark", brandConfig.theme.brandDark);
    root.setProperty("--bg-surface", brandConfig.theme.bgSurface);
    root.setProperty("--bg-card", brandConfig.theme.bgCard);
    root.setProperty("--badge-save", brandConfig.theme.badgeSave);
    document.title = `${brandConfig.brandName} — ${brandConfig.tagline}`;
  }, []);

  // Load products & reels from Google Sheets (or Demo Seed Data)
  useEffect(() => {
    let active = true;
    fetchStoreCatalog().then((data) => {
      if (!active) return;
      setProducts(data.products);
      setReels(data.reels);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("wl_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wl_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const handleAddToCart = (product, size) => {
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.size === size
      );
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }
      return [...prev, { product, size, qty: 1 }];
    });
    showToast(`Added "${product.title}" (${size}) to bag`);
  };

  const handleBuyNow = (product, size) => {
    handleAddToCart(product, size);
    setCartOpen(true);
  };

  const handleUpdateQty = (productId, size, delta) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === productId && i.size === size
            ? { ...i, qty: i.qty + delta }
            : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const handleRemoveCartItem = (productId, size) => {
    setCart((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.size === size))
    );
  };

  const handleToggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#111111]">
      <Header
        products={products}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenPitchModal={() => setPitchOpen(true)}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      <main className="flex-1">
        <HeroAndCategories onSelectCategory={setActiveCategory} />

        <BestsellersCarousel
          products={products}
          loading={loading}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onQuickView={(p) => setQuickViewProduct(p)}
        />

        <CatalogSection
          products={products}
          loading={loading}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onQuickView={(p) => setQuickViewProduct(p)}
        />

        <ReelsAndCommunity
          reels={reels}
          products={products}
          onBuyNow={handleBuyNow}
        />
      </main>

      <Footer onSelectCategory={setActiveCategory} />

      {/* Drawers & Modals */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        items={wishlistProducts}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      <PitchModal
        isOpen={pitchOpen}
        onOpen={() => setPitchOpen(true)}
        onClose={() => setPitchOpen(false)}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs sm:text-sm font-semibold shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
