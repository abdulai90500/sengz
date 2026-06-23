"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Calendar, MapPin, DollarSign, Users, Image, Tag, ArrowLeft, Check } from "lucide-react";
import Link from "next/link";

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  location: z.string().min(3, "Location is required"),
  venue: z.string().optional(),
  eventDate: z.string().min(1, "Event date is required"),
  endDate: z.string().optional(),
  price: z.string(),
  currency: z.string(),
  capacity: z.string().optional(),
  image: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

type FormData = z.infer<typeof schema>;

export default function CreateEventPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState(1);

  const { register, handleSubmit, formState: { errors }, watch } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { price: "0", currency: "USD" },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Failed to create event");
      router.push(`/dashboard/events/${result.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { num: 1, label: "Event Details" },
    { num: 2, label: "Pricing & Capacity" },
    { num: 3, label: "Review & Publish" },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 pt-24 pb-20">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link href="/dashboard" className="p-2 rounded-xl hover:bg-purple-900/30 text-purple-400">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-white">Create New Event</h1>
            <p className="text-purple-400 text-xs mt-0.5">Fill in the details to publish your event</p>
          </div>
        </div>

        {/* Stepper */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center gap-2 flex-1">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                  step > s.num
                    ? "gradient-brand text-white"
                    : step === s.num
                    ? "border-2 border-violet-500 text-violet-400"
                    : "border border-purple-800/40 text-purple-600"
                }`}
              >
                {step > s.num ? <Check className="w-3.5 h-3.5" /> : s.num}
              </div>
              <span className={`text-xs font-medium ${step >= s.num ? "text-purple-200" : "text-purple-600"}`}>
                {s.label}
              </span>
              {i < steps.length - 1 && <div className="flex-1 h-px bg-purple-800/30" />}
            </div>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {step === 1 && (
            <div className="card space-y-5">
              <h2 className="font-bold text-white text-base border-b border-purple-900/30 pb-3">Event Information</h2>

              <div>
                <label className="text-xs text-purple-300 font-semibold uppercase tracking-wider block mb-1.5">Event Title *</label>
                <input {...register("title")} className="input-field" placeholder="e.g. Freetown Music Festival 2025" />
                {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
              </div>

              <div>
                <label className="text-xs text-purple-300 font-semibold uppercase tracking-wider block mb-1.5">Description *</label>
                <textarea {...register("description")} rows={4} className="input-field resize-none" placeholder="Tell attendees what to expect..." />
                {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-purple-300 font-semibold uppercase tracking-wider block mb-1.5">
                    <MapPin className="w-3 h-3 inline mr-1" /> Location *
                  </label>
                  <input {...register("location")} className="input-field" placeholder="City, Country" />
                  {errors.location && <p className="text-red-400 text-xs mt-1">{errors.location.message}</p>}
                </div>
                <div>
                  <label className="text-xs text-purple-300 font-semibold uppercase tracking-wider block mb-1.5">Venue</label>
                  <input {...register("venue")} className="input-field" placeholder="Venue name" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-purple-300 font-semibold uppercase tracking-wider block mb-1.5">
                    <Calendar className="w-3 h-3 inline mr-1" /> Start Date & Time *
                  </label>
                  <input {...register("eventDate")} type="datetime-local" className="input-field" />
                  {errors.eventDate && <p className="text-red-400 text-xs mt-1">{errors.eventDate.message}</p>}
                </div>
                <div>
                  <label className="text-xs text-purple-300 font-semibold uppercase tracking-wider block mb-1.5">End Date & Time</label>
                  <input {...register("endDate")} type="datetime-local" className="input-field" />
                </div>
              </div>

              <div>
                <label className="text-xs text-purple-300 font-semibold uppercase tracking-wider block mb-1.5">
                  <Image className="w-3 h-3 inline mr-1" /> Event Image URL
                </label>
                <input {...register("image")} className="input-field" placeholder="https://..." />
                {errors.image && <p className="text-red-400 text-xs mt-1">{errors.image.message}</p>}
              </div>

              <button type="button" onClick={() => setStep(2)} className="btn-primary w-full justify-center py-3">
                Continue to Pricing →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="card space-y-5">
              <h2 className="font-bold text-white text-base border-b border-purple-900/30 pb-3">Pricing & Capacity</h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-purple-300 font-semibold uppercase tracking-wider block mb-1.5">
                    <DollarSign className="w-3 h-3 inline mr-1" /> Ticket Price
                  </label>
                  <input {...register("price")} type="number" min="0" step="0.01" className="input-field" placeholder="0 for free" />
                </div>
                <div>
                  <label className="text-xs text-purple-300 font-semibold uppercase tracking-wider block mb-1.5">Currency</label>
                  <select {...register("currency")} className="input-field cursor-pointer">
                    <option value="USD">USD – US Dollar</option>
                    <option value="SLL">SLL – Sierra Leone Leone</option>
                    <option value="GBP">GBP – British Pound</option>
                    <option value="EUR">EUR – Euro</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-purple-300 font-semibold uppercase tracking-wider block mb-1.5">
                  <Users className="w-3 h-3 inline mr-1" /> Capacity (leave blank for unlimited)
                </label>
                <input {...register("capacity")} type="number" min="1" className="input-field" placeholder="e.g. 500" />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1 justify-center py-3">
                  ← Back
                </button>
                <button type="button" onClick={() => setStep(3)} className="btn-primary flex-1 justify-center py-3">
                  Review →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="card space-y-5">
              <h2 className="font-bold text-white text-base border-b border-purple-900/30 pb-3">Review & Publish</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-purple-900/20">
                  <span className="text-purple-400">Title</span>
                  <span className="text-white font-medium">{watch("title") || "—"}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-purple-900/20">
                  <span className="text-purple-400">Location</span>
                  <span className="text-white">{watch("location") || "—"}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-purple-900/20">
                  <span className="text-purple-400">Date</span>
                  <span className="text-white">{watch("eventDate") ? new Date(watch("eventDate")).toLocaleDateString() : "—"}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-purple-900/20">
                  <span className="text-purple-400">Price</span>
                  <span className="text-amber-400 font-bold">
                    {parseFloat(watch("price") || "0") === 0 ? "FREE" : `${watch("currency")} ${watch("price")}`}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-purple-400">Capacity</span>
                  <span className="text-white">{watch("capacity") || "Unlimited"}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-900/20 border border-amber-700/30 text-amber-300 text-xs">
                Your event will be saved as a <strong>Draft</strong>. You can publish it from the event management page.
              </div>

              {error && <p className="text-red-400 text-sm text-center">{error}</p>}

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(2)} className="btn-outline flex-1 justify-center py-3">
                  ← Back
                </button>
                <button type="submit" disabled={loading} className="btn-gold flex-1 justify-center py-3 text-base">
                  {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Creating...</> : "Create Event"}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </main>
  );
}
