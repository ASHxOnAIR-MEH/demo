import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Trash,
  Plus,
  Minus,
  ShoppingBag,
  WhatsappLogo,
  CheckCircle,
  ArrowLeft,
} from "@phosphor-icons/react";
import brandConfig from "../config/brandConfig";
import { submitOrderToSheet } from "../services/googleDb";

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [step, setStep] = useState("cart"); // "cart" | "checkout" | "success"
  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState(null);
  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    address: "",
    pincode: "",
    payment_method: "COD",
  });

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.sale_price_inr * item.qty,
    0
  );
  const freeShipping = subtotal >= brandConfig.freeShippingThresholdInr || subtotal === 0;
  const shipping = freeShipping ? 0 : brandConfig.shippingFeeInr;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(
    0,
    brandConfig.freeShippingThresholdInr - subtotal
  );

  const buildWhatsAppOrderText = (orderId = "QUICK-WA") => {
    const lines = cartItems.map(
      (i, idx) =>
        `${idx + 1}. ${i.product.title} (Size: ${i.size}) x${i.qty} = ₹${
          i.product.sale_price_inr * i.qty
        }`
    );
    return encodeURIComponent(
      `Hello ${brandConfig.brandName}! I'd like to place an order (${orderId}):\n\n${lines.join(
        "\n"
      )}\n\nShipping: ${shipping === 0 ? "FREE" : "₹" + shipping}\nTotal: ₹${total}\nPayment: ${
        form.payment_method
      }\nName: ${form.customer_name || "Customer"}\nPhone: ${
        form.phone || ""
      }\nAddress: ${form.address || ""}, ${form.pincode || ""}`
    );
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const itemsSummary = cartItems.map((i) => ({
      id: i.product.id,
      title: i.product.title,
      size: i.size,
      qty: i.qty,
      price_inr: i.product.sale_price_inr,
    }));

    const res = await submitOrderToSheet({
      customer_name: form.customer_name,
      phone: form.phone,
      address: form.address,
      pincode: form.pincode,
      items_json: JSON.stringify(itemsSummary),
      total_inr: total,
      payment_method: form.payment_method,
      order_status: "New Order",
    });

    setSubmitting(false);
    setOrderResult(res);
    setStep("success");
    onClearCart();
  };

  const handleClose = () => {
    setStep("cart");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-w-md bg-[#FAF9F6] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-white border-b border-black/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {step === "checkout" && (
                  <button
                    onClick={() => setStep("cart")}
                    className="p-1.5 rounded-lg hover:bg-neutral-100 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <ShoppingBag className="w-5 h-5 text-[#B8731E]" />
                <h3 className="font-editorial text-lg font-bold text-[#111111]">
                  {step === "cart"
                    ? `Your Bag (${cartItems.reduce((s, i) => s + i.qty, 0)})`
                    : step === "checkout"
                    ? "Express Checkout"
                    : "Order Confirmed"}
                </h3>
              </div>
              <button
                onClick={handleClose}
                className="p-2 rounded-full hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {step === "success" ? (
                <div className="bg-white rounded-2xl border border-black/8 p-6 text-center space-y-4 my-6">
                  <div className="w-14 h-14 rounded-full bg-[#1E7E34]/15 text-[#1E7E34] flex items-center justify-center mx-auto">
                    <CheckCircle weight="fill" className="w-8 h-8" />
                  </div>
                  <h4 className="font-editorial text-2xl font-bold text-[#111111]">
                    Thank You, {form.customer_name || "Shopper"}!
                  </h4>
                  <p className="text-sm text-neutral-600">
                    Your order{" "}
                    <span className="font-bold text-[#111111]">
                      {orderResult?.order_id}
                    </span>{" "}
                    has been{" "}
                    {orderResult?.mode === "google-sheets"
                      ? "saved to the store Google Sheet!"
                      : "logged in Demo Mode (connect Google Sheet in brandConfig.js for live sync)."}
                  </p>
                  <button
                    onClick={handleClose}
                    className="w-full py-3 rounded-xl text-white text-sm font-bold cursor-pointer"
                    style={{ backgroundColor: "var(--brand-dark)" }}
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-neutral-300 mx-auto" />
                  <p className="font-editorial text-xl font-bold text-[#111111]">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-neutral-500">
                    Add your favorite styles to test the checkout &amp; WhatsApp order flow.
                  </p>
                </div>
              ) : step === "cart" ? (
                <div className="space-y-4">
                  {/* Free Shipping Banner */}
                  <div className="bg-white rounded-xl p-3 border border-black/8 text-xs">
                    {freeShipping ? (
                      <p className="font-semibold text-[#1E7E34]">
                        ✓ You unlocked FREE Pan-India Shipping!
                      </p>
                    ) : (
                      <p className="text-neutral-700">
                        Add{" "}
                        <span className="font-bold text-[#111111] tabular-nums">
                          ₹{remainingForFreeShipping}
                        </span>{" "}
                        more for{" "}
                        <span className="font-bold text-[#1E7E34]">
                          FREE Shipping
                        </span>
                      </p>
                    )}
                  </div>

                  {/* Items */}
                  {cartItems.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="bg-white rounded-xl p-3 border border-black/8 flex gap-3"
                    >
                      <img
                        src={item.product.image_url_1}
                        alt={item.product.title}
                        className="w-20 h-24 object-cover rounded-lg shrink-0 bg-neutral-100"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-semibold text-[#111111] line-clamp-2">
                              {item.product.title}
                            </p>
                            <button
                              onClick={() =>
                                onRemoveItem(item.product.id, item.size)
                              }
                              className="text-neutral-400 hover:text-red-500 cursor-pointer"
                            >
                              <Trash className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-neutral-500 mt-0.5">
                            Size: <span className="font-semibold">{item.size}</span>
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="inline-flex items-center border border-black/15 rounded-lg">
                            <button
                              onClick={() =>
                                onUpdateQty(item.product.id, item.size, -1)
                              }
                              className="p-1.5 hover:bg-neutral-100 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              onClick={() =>
                                onUpdateQty(item.product.id, item.size, 1)
                              }
                              className="p-1.5 hover:bg-neutral-100 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm font-bold tabular-nums text-[#111111]">
                            ₹
                            {(
                              item.product.sale_price_inr * item.qty
                            ).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Checkout Form */
                <form
                  id="checkout-form"
                  onSubmit={handleCheckoutSubmit}
                  className="space-y-4 bg-white p-4 rounded-2xl border border-black/8"
                >
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.customer_name}
                      onChange={(e) =>
                        setForm({ ...form, customer_name: e.target.value })
                      }
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#B8731E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#B8731E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                      Delivery Address *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={form.address}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                      placeholder="House/Flat No., Street, Landmark, City"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#B8731E]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.pincode}
                        onChange={(e) =>
                          setForm({ ...form, pincode: e.target.value })
                        }
                        placeholder="560001"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 text-sm focus:outline-none focus:border-[#B8731E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                        Payment Method
                      </label>
                      <select
                        value={form.payment_method}
                        onChange={(e) =>
                          setForm({ ...form, payment_method: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-lg border border-black/15 text-sm bg-white focus:outline-none focus:border-[#B8731E]"
                      >
                        <option value="COD">Cash on Delivery</option>
                        <option value="UPI">UPI (GPay / PhonePe)</option>
                      </select>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Footer Actions */}
            {cartItems.length > 0 && step !== "success" && (
              <div className="p-5 bg-white border-t border-black/10 space-y-3">
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-neutral-600">
                    <span>Subtotal</span>
                    <span className="tabular-nums">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between text-neutral-600">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {shipping === 0 ? "FREE" : `₹${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-base text-[#111111] pt-1 border-t border-black/5">
                    <span>Total Payable</span>
                    <span className="tabular-nums">
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {step === "cart" ? (
                  <div className="space-y-2">
                    <button
                      onClick={() => setStep("checkout")}
                      className="w-full py-3 rounded-xl text-white text-sm font-bold cursor-pointer"
                      style={{ backgroundColor: "var(--brand-dark)" }}
                    >
                      Proceed to Checkout
                    </button>
                    <a
                      href={`https://wa.me/${brandConfig.contact.whatsappNumber}?text=${buildWhatsAppOrderText()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-xl bg-[#1E7E34] text-white text-xs font-bold flex items-center justify-center gap-2"
                    >
                      <WhatsappLogo weight="fill" className="w-4 h-4" />
                      Quick Order via WhatsApp
                    </a>
                  </div>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl text-white text-sm font-bold cursor-pointer disabled:opacity-60"
                    style={{ backgroundColor: "var(--brand-primary)" }}
                  >
                    {submitting
                      ? "Placing Order..."
                      : `Place Order (₹${total.toLocaleString("en-IN")})`}
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
