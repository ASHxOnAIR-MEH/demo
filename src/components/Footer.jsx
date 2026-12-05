import React from "react";
import { MapPin, Clock, Phone, Mail, MessageCircle, ExternalLink } from "lucide-react";
import brandConfig from "../config/brandConfig";

const PAYMENT_BADGES = [
  "UPI",
  "GPay",
  "PhonePe",
  "Paytm",
  "Visa",
  "Mastercard",
  "RuPay",
  "Cash on Delivery",
];

export default function Footer({ onSelectCategory }) {
  const scrollToCatalog = (cat) => {
    onSelectCategory(cat);
    const el = document.getElementById("catalog-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="text-neutral-300 pt-14 pb-8"
      style={{ backgroundColor: "var(--brand-dark)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className="px-2.5 py-1 rounded text-[11px] font-bold tracking-widest text-white uppercase"
                style={{ backgroundColor: "var(--brand-primary)" }}
              >
                {brandConfig.logoBadgeText}
              </span>
              <span className="font-editorial text-xl font-bold text-white">
                {brandConfig.brandName}
              </span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed">
              {brandConfig.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={brandConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-xs font-medium text-white transition-colors"
                title={brandConfig.contact.instagramHandle}
              >
                <svg className="w-3.5 h-3.5 text-[#F3D19E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                YOUR INSTAGRAM
              </a>
              <a
                href={`https://wa.me/${brandConfig.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-xs font-medium text-white transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#4ADE80]" />
                YOUR WHATSAPP
              </a>
              <a
                href={brandConfig.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-xs font-medium text-white transition-colors"
              >
                <svg className="w-3.5 h-3.5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                {brandConfig.contact.facebookLabel}
              </a>
            </div>
          </div>

          {/* Column 2: Shop Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Shop Categories
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Men", val: "Men" },
                { label: "Female", val: "Female" },
                { label: "Kids", val: "Kids" },
                { label: "New Launch", val: "New Launch" },
                { label: "Combos & Offers", val: "Combos" },
              ].map((item) => (
                <li key={item.val}>
                  <button
                    onClick={() => scrollToCatalog(item.val)}
                    className="hover:text-[#F3D19E] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Store Location & Hours */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Store Location &amp; Hours
            </h4>
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-neutral-300">
              <MapPin className="w-4 h-4 shrink-0 text-[#B8731E] mt-0.5" />
              <span>{brandConfig.storeAddress}</span>
            </div>

            {/* Embedded Google Map Placeholder */}
            <div className="rounded-xl border border-white/15 bg-white/5 p-3">
              {brandConfig.googleMap.embedUrl ? (
                <iframe
                  title={brandConfig.googleMap.label}
                  src={brandConfig.googleMap.embedUrl}
                  className="w-full h-24 rounded-lg border-0 mb-2"
                  loading="lazy"
                />
              ) : (
                <div className="h-20 rounded-lg bg-gradient-to-br from-neutral-800 to-neutral-900 border border-dashed border-white/20 flex flex-col items-center justify-center text-center px-2 mb-2.5">
                  <MapPin className="w-4 h-4 text-[#B8731E] mb-1" />
                  <span className="text-[11px] font-bold tracking-wider text-white">
                    {brandConfig.googleMap.label}
                  </span>
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                <a
                  href={brandConfig.googleMap.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "var(--brand-primary)" }}
                >
                  {brandConfig.googleMap.buttonText} / Get Directions
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="space-y-1 text-xs text-neutral-400">
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 shrink-0 text-[#B8731E] mt-0.5" />
                <div>
                  <p>{brandConfig.openingHours.weekdays}</p>
                  <p>{brandConfig.openingHours.sunday}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Phone className="w-3.5 h-3.5 shrink-0 text-[#B8731E]" />
                <span>
                  {brandConfig.contact.phoneDisplay} ({brandConfig.contact.whatsappPlaceholderLabel})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 shrink-0 text-[#B8731E]" />
                <span>{brandConfig.contact.email}</span>
              </div>
            </div>
          </div>

          {/* Column 4: Policies & Payments */}
          <div className="space-y-5">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
                Policies &amp; Support
              </h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li>
                  <a href="#catalog-section" className="hover:text-white transition-colors">
                    Return &amp; 7-Day Exchange Policy
                  </a>
                </li>
                <li>
                  <a href="#catalog-section" className="hover:text-white transition-colors">
                    Shipping &amp; Pan-India Delivery
                  </a>
                </li>
                <li>
                  <a href="#catalog-section" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#catalog-section" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-2.5">
                100% Secure Indian Payments
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PAYMENT_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="px-2.5 py-1 rounded bg-white/10 text-[11px] font-semibold text-neutral-200 border border-white/10"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>
            © {brandConfig.foundedYear} {brandConfig.brandName}. All rights reserved.
          </p>
          <p>
            White-Label E-Commerce Demo · Configured via <code className="text-neutral-300">brandConfig.js</code>
          </p>
        </div>
      </div>
    </footer>
  );
}
