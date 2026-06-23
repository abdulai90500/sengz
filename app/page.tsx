import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import ProposalSection from "@/components/ProposalSection";
import {
  Ticket,
  Zap,
  QrCode,
  BarChart3,
  Smartphone,
  LayoutDashboard,
  Shield,
  ScanLine,
  ArrowRight,
  Phone,
  Star,
} from "lucide-react";

async function getFeaturedEvents() {
  try {
    return await prisma.event.findMany({
      where: { status: "PUBLISHED" },
      include: { category: true, tickets: true },
      orderBy: { eventDate: "asc" },
      take: 6,
    });
  } catch {
    return [];
  }
}

const features = [
  { icon: Zap, title: "Create Events", desc: "Launch events in minutes with our streamlined creation flow.", color: "text-amber-400" },
  { icon: Ticket, title: "Sell Tickets", desc: "Accept payments online via Stripe or mobile money.", color: "text-violet-400" },
  { icon: QrCode, title: "QR Tickets", desc: "Auto-generated QR codes sent instantly to buyers.", color: "text-emerald-400" },
  { icon: BarChart3, title: "Event Analytics", desc: "Real-time revenue, attendance, and sales insights.", color: "text-blue-400" },
  { icon: Smartphone, title: "Mobile Friendly", desc: "Fully responsive — buy and manage on any device.", color: "text-pink-400" },
  { icon: LayoutDashboard, title: "Organizer Dashboard", desc: "Manage events, attendees, and revenue in one place.", color: "text-amber-400" },
  { icon: Shield, title: "Admin Dashboard", desc: "Full platform oversight for administrators.", color: "text-violet-400" },
  { icon: ScanLine, title: "Ticket Verification", desc: "Instant QR code scanning at event entrances.", color: "text-emerald-400" },
];

export default async function HomePage() {
  const events = await getFeaturedEvents();

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative gradient-hero pt-32 pb-32 overflow-hidden min-h-[80vh] flex items-center justify-center">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-violet-800/30 rounded-full blur-[100px]" />
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-violet-900/20 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-6 leading-tight drop-shadow-md">
            Built for Event <br /> Organizers
          </h1>
          <p className="text-base sm:text-lg text-slate-700 font-medium mb-12 max-w-2xl drop-shadow-sm">
            Everything you need to plan, manage, and sell out your next event, all on one platform.
          </p>

          {/* Search Bar */}
          <div className="w-full max-w-3xl relative mb-12 group">
            <input
              type="text"
              placeholder="Search events, location, etc..."
              className="w-full pl-8 pr-16 py-5 rounded-full bg-white text-slate-900 placeholder:text-slate-500 font-medium text-lg outline-none focus:ring-4 focus:ring-violet-500/50 shadow-2xl transition-all"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Reviews/Avatars */}
          <div className="flex items-center gap-4 bg-white/60 backdrop-blur-md rounded-full pl-3 pr-6 py-2 border border-slate-200 shadow-sm">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full bg-violet-500 border-2 border-white flex items-center justify-center text-xs font-bold text-white">AJ</div>
              <div className="w-10 h-10 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center text-xs font-bold text-white">SM</div>
              <div className="w-10 h-10 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-xs font-bold text-white">TK</div>
            </div>
            <div className="flex flex-col items-start">
              <div className="flex gap-1 mb-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs text-slate-700 font-medium">350+ Reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Slider */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 mb-12">
        <div className="relative w-full overflow-hidden mask-edges py-4">
          <div className="flex gap-4 animate-marquee whitespace-nowrap">
            {/* Duplicated list to enable seamless infinite loop scrolling */}
            {[
              "Music", "Tech", "Carnival", "Business", "Workshop", "Politics", "Sports", "Arts",
              "Music", "Tech", "Carnival", "Business", "Workshop", "Politics", "Sports", "Arts"
            ].map((cat, index) => (
              <Link 
                key={`${cat}-${index}`} 
                href={`/events?category=${cat.toLowerCase()}`} 
                className="flex-shrink-0 px-6 py-3 rounded-full bg-white border border-slate-200 text-slate-700 font-medium hover:border-sky-400 hover:text-sky-500 hover:scale-105 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 shadow-sm"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      {events.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-white">Upcoming Events</h2>
              <p className="text-purple-400 text-sm mt-1">Don&apos;t miss out — get your tickets now</p>
            </div>
            <Link href="/events" className="btn-outline py-2 text-sm">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="flex gap-6 overflow-x-auto no-scrollbar snap-x pb-8">
            {events.map((event) => (
              <div key={event.id} className="snap-start flex-shrink-0 w-[280px] sm:w-[320px]">
                <EventCard
                  id={event.id}
                  title={event.title}
                  description={event.description}
                  location={event.location}
                  eventDate={event.eventDate}
                  price={event.price}
                  currency={event.currency}
                  image={event.image}
                  category={event.category}
                  ticketCount={event.tickets.length}
                  capacity={event.capacity}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="services">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">Everything You Need</h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            A complete toolkit for event organizers and attendees — from creation to check-in.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.slice(0, 4).map((feature) => (
            <div key={feature.title} className="bg-white border border-slate-200 rounded-2xl p-6 group hover:border-sky-300 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-sky-50 ${feature.color} group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-5 h-5 text-sky-500" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm mb-2">{feature.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mobile App Promo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-sky-50 rounded-3xl overflow-hidden flex flex-col lg:flex-row items-center border border-sky-100">
          <div className="p-10 lg:p-16 lg:w-1/2">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Book Events From Anywhere</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Download the Sengz Global Express app to discover events, buy tickets securely, and access your QR tickets offline. Available on iOS and Android.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button className="flex items-center gap-3 px-6 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white hover:bg-slate-800 transition-colors w-full sm:w-auto justify-center">
                <Smartphone className="w-6 h-6 text-sky-400" />
                <div className="text-left">
                  <p className="text-[10px] text-slate-300 leading-none">GET IT ON</p>
                  <p className="font-semibold text-sm leading-tight mt-0.5">Google Play</p>
                </div>
              </button>
              <button className="flex items-center gap-3 px-6 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white hover:bg-slate-800 transition-colors w-full sm:w-auto justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.74 3.58-.79 2.15-.05 3.65 1.05 4.5 2.53-2.06 1.25-2.22 3.86-.48 5.1-.47 1.25-1.16 2.45-1.9 3.55l-.78-.22zm-3.64-14.3c.04-1.74 1.4-3.32 3.12-3.48.33 2.06-1.12 3.73-3.12 3.48z"/></svg>
                <div className="text-left">
                  <p className="text-[10px] text-purple-300 leading-none">Download on the</p>
                  <p className="font-semibold text-sm leading-tight mt-0.5">App Store</p>
                </div>
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 bg-sky-100/50 w-full h-80 flex items-end justify-center px-8 pt-12 relative overflow-hidden">
            <div className="w-56 h-[110%] bg-white rounded-t-[2.5rem] border-x-8 border-t-8 border-slate-200 shadow-2xl relative translate-y-4">
               {/* Phone Notch */}
               <div className="absolute top-0 inset-x-0 h-6 flex justify-center">
                  <div className="w-24 h-5 bg-slate-200 rounded-b-xl"></div>
               </div>
               {/* Screen UI Mockup */}
               <div className="mt-10 px-4 space-y-4">
                 <div className="flex justify-between items-center mb-6">
                    <div className="w-8 h-8 rounded-full bg-slate-100"></div>
                    <div className="w-16 h-3 bg-sky-100 rounded-full"></div>
                 </div>
                 <div className="h-32 bg-gradient-to-br from-sky-400 to-blue-500 rounded-2xl p-4 flex flex-col justify-end">
                    <div className="w-2/3 h-3 bg-white/40 rounded-full mb-2"></div>
                    <div className="w-1/3 h-2 bg-white/40 rounded-full"></div>
                 </div>
                 <div className="grid grid-cols-2 gap-3">
                   <div className="h-20 bg-slate-50 rounded-xl"></div>
                   <div className="h-20 bg-slate-50 rounded-xl"></div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <ProposalSection />

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl gradient-brand p-12 text-center glow relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-900/40 to-purple-900/20 pointer-events-none" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Ready to host your event?
            </h2>
            <p className="text-purple-200 mb-8 text-sm">
              Join hundreds of organizers already using Sengz Global Express to sell tickets and manage attendees.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/register" className="btn-gold px-8 py-3 text-base">
                Start for Free <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="tel:+23279711525" className="flex items-center gap-2 text-white font-semibold hover:text-amber-300 transition-colors">
                <Phone className="w-4 h-4" /> +232 79 711525
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
