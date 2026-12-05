import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Storefront, PaperPlaneTilt, CheckCircle } from "@phosphor-icons/react";
import brandConfig from "../config/brandConfig";
import { submitWebsiteInquiry } from "../services/googleDb";

export default function PitchModal({ isOpen, onOpen, onClose }) {
  const [form, setForm] = useState({
    owner_name: "",
    brand_name: "",
    whatsapp: "",
    instagram_url: "",
    city: "",
    notes: brandConfig.demoPitch.availablePlans[0],
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!brandConfig.demoPitch.enabled) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await submitWebsiteInquiry(form);
    setSubmitting(false);
    setSubmitted(true);

    const waText = encodeURIComponent(
      `Hi ${brandConfig.demoPitch.agencyName}! I saw the live clothing store demo and want to order this website for my brand.\n\n` +
        `• Owner Name: ${form.owner_name}\n` +
        `• Brand Name: ${form.brand_name}\n` +
        `• WhatsApp: ${form.whatsapp}\n` +
        `• Instagram: ${form.instagram_url || "N/A"}\n` +
        `• City: ${form.city}\n` +
        `• Preferred Plan: ${form.notes}`
    );
    window.open(
      `https://wa.me/${brandConfig.demoPitch.agencyWhatsappNumber}?text=${waText}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      {/* Floating Bottom-Right Pitch Badge */}
      <button
        onClick={onOpen}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-4 py-3 rounded-full text-white text-xs sm:text-sm font-bold shadow-xl border border-white/20 transition-transform hover:scale-105 cursor-pointer"
        style={{ backgroundColor: "var(--brand-dark)" }}
      >
        <Storefront className="w-4 h-4 text-[#F3D19E]" />
        <span>{brandConfig.demoPitch.badgeText}</span>
      </button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative z-10 w-full max-w-lg bg-[#FAF9F6] rounded-3xl shadow-2xl border border-black/10 overflow-hidden"
            >
              <div
                className="px-6 py-5 text-white flex items-center justify-between"
                style={{ backgroundColor: "var(--brand-dark)" }}
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#F3D19E]">
                    For Clothing Brand Owners
                  </span>
                  <h3 className="font-editorial text-xl sm:text-2xl font-bold">
                    Get This Storefront for Your Brand
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 max-h-[80vh] overflow-y-auto">
                {submitted ? (
                  <div className="text-center py-6 space-y-4">
                    <CheckCircle weight="fill" className="w-12 h-12 text-[#1E7E34] mx-auto" />
                    <h4 className="font-editorial text-2xl font-bold text-[#111111]">
                      Inquiry Received!
                    </h4>
                    <p className="text-sm text-neutral-600">
                      Your details were logged to{" "}
                      <code className="font-semibold">Website_Inquiries</code> and
                      WhatsApp was opened so we can customize{" "}
                      <span className="font-bold">{form.brand_name}</span> right away.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        onClose();
                      }}
                      className="px-6 py-2.5 rounded-full text-white text-sm font-bold cursor-pointer"
                      style={{ backgroundColor: "var(--brand-dark)" }}
                    >
                      Back to Live Demo
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.owner_name}
                          onChange={(e) =>
                            setForm({ ...form, owner_name: e.target.value })
                          }
                          placeholder="Store Owner Name"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#B8731E]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                          Brand / Shop Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.brand_name}
                          onChange={(e) =>
                            setForm({ ...form, brand_name: e.target.value })
                          }
                          placeholder="e.g. Loom & Co."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#B8731E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                          WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={form.whatsapp}
                          onChange={(e) =>
                            setForm({ ...form, whatsapp: e.target.value })
                          }
                          placeholder="+91 98XXX XXXXX"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#B8731E]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                          Store City / Location *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.city}
                          onChange={(e) =>
                            setForm({ ...form, city: e.target.value })
                          }
                          placeholder="e.g. Surat, Mumbai, Delhi"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#B8731E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                        Instagram Page Link
                      </label>
                      <input
                        type="text"
                        value={form.instagram_url}
                        onChange={(e) =>
                          setForm({ ...form, instagram_url: e.target.value })
                        }
                        placeholder="https://instagram.com/yourbrand"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#B8731E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                        Preferred Plan / Notes
                      </label>
                      <select
                        value={form.notes}
                        onChange={(e) =>
                          setForm({ ...form, notes: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#B8731E]"
                      >
                        {brandConfig.demoPitch.availablePlans.map((plan) => (
                          <option key={plan} value={plan}>
                            {plan}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full mt-2 py-3.5 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                      style={{ backgroundColor: "var(--brand-primary)" }}
                    >
                      <PaperPlaneTilt className="w-4 h-4" />
                      {submitting
                        ? "Submitting..."
                        : "Request Custom Store on WhatsApp"}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
