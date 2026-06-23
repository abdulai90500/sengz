"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, Smartphone, CheckCircle, Loader2, X } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface PurchaseModalProps {
  eventId: string;
  eventTitle: string;
  price: number;
  currency: string;
  onClose: () => void;
}

export default function PurchaseModal({ eventId, eventTitle, price, currency, onClose }: PurchaseModalProps) {
  const router = useRouter();
  const [step, setStep] = useState<"details" | "payment" | "success">("details");
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "orange_money" | "afrimoney" | "free">(
    price === 0 ? "free" : "stripe"
  );
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [ticketId, setTicketId] = useState("");
  const [error, setError] = useState("");

  const handlePurchase = async () => {
    if (!form.name || !form.email) {
      setError("Please fill in your name and email.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId,
          buyerName: form.name,
          buyerEmail: form.email,
          buyerPhone: form.phone,
          paymentMethod,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Purchase failed");

      if (paymentMethod === "stripe" && data.stripeUrl) {
        window.location.href = data.stripeUrl;
        return;
      }

      setTicketId(data.ticket.id);
      setStep("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-card rounded-2xl w-full max-w-md border border-purple-700/40 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-purple-900/30">
          <div>
            <h2 className="text-lg font-bold text-white">Get Your Ticket</h2>
            <p className="text-purple-400 text-xs mt-0.5">{eventTitle}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-purple-900/30 text-purple-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === "details" && (
          <div className="p-6 space-y-4">
            <div className="text-center py-2">
              <p className="text-3xl font-black gradient-text">
                {price === 0 ? "FREE" : formatCurrency(price, currency)}
              </p>
              <p className="text-purple-400 text-xs mt-1">per ticket</p>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Full Name *"
                className="input-field"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email Address *"
                className="input-field"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Phone Number (optional)"
                className="input-field"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>

            {price > 0 && (
              <div className="space-y-2">
                <p className="text-xs text-purple-300 font-semibold uppercase tracking-wider">Payment Method</p>
                {[
                  { id: "stripe", label: "Credit / Debit Card", icon: CreditCard, sub: "Visa, Mastercard, etc." },
                  { id: "orange_money", label: "Orange Money", icon: Smartphone, sub: "Sierra Leone mobile money" },
                  { id: "afrimoney", label: "Afrimoney", icon: Smartphone, sub: "Sierra Leone mobile money" },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === method.id
                        ? "border-violet-500 bg-violet-900/20"
                        : "border-purple-800/40 hover:border-purple-600/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={paymentMethod === (method.id as typeof paymentMethod)}
                      onChange={() => setPaymentMethod(method.id as typeof paymentMethod)}
                      className="sr-only"
                    />
                    <method.icon className="w-4 h-4 text-purple-300" />
                    <div>
                      <p className="text-sm text-white font-medium">{method.label}</p>
                      <p className="text-xs text-purple-400">{method.sub}</p>
                    </div>
                  </label>
                ))}
              </div>
            )}

            {error && <p className="text-red-400 text-xs text-center">{error}</p>}

            <button
              onClick={handlePurchase}
              disabled={loading}
              className="btn-gold w-full justify-center py-3 text-base"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</>
              ) : (
                <>{price === 0 ? "Get Free Ticket" : `Pay ${formatCurrency(price, currency)}`}</>
              )}
            </button>
          </div>
        )}

        {step === "success" && (
          <div className="p-8 text-center">
            <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-4 animate-pulse" />
            <h3 className="text-xl font-bold text-white mb-2">Ticket Confirmed! 🎉</h3>
            <p className="text-purple-300 text-sm mb-6">
              Your ticket has been sent to <strong>{form.email}</strong>. Check your inbox!
            </p>
            <button
              onClick={() => router.push(`/tickets/${ticketId}`)}
              className="btn-primary w-full justify-center py-3"
            >
              View My Ticket
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
