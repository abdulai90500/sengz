"use client";

import Link from "next/link";
import { Ticket, Phone, Mail, MapPin } from "lucide-react";

function Facebook({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function Instagram({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function Twitter({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center">
                <Ticket className="w-4 h-4 text-amber-400" />
              </div>
              <span className="text-xl font-black tracking-widest text-slate-900">Sengz GLOBAL EXPRESS</span>
            </Link>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Sierra Leone&apos;s premier event ticketing platform.
            </p>
            <div className="space-y-3">
              <a href="tel:+23279711525" className="flex items-center gap-2 text-sm text-slate-600 hover:text-sky-500 transition-colors">
                <Phone className="w-4 h-4" /> +232 79 711525
              </a>
              <a href="mailto:hello@sengz.com" className="flex items-center gap-2 text-sm text-slate-600 hover:text-sky-500 transition-colors">
                <Mail className="w-4 h-4" /> hello@sengz.com
              </a>
              <span className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4" /> Freetown, Sierra Leone
              </span>
            </div>
          </div>

          {/* Discover */}
          <div>
            <h3 className="text-slate-900 font-semibold text-sm mb-4 uppercase tracking-wider">Discover</h3>
            <ul className="space-y-3">
              {[
                { href: "/events", label: "Browse Events" },
                { href: "/#categories", label: "Categories" },
                { href: "/#trending", label: "Trending" },
                { href: "/#latest", label: "Latest Events" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-600 hover:text-sky-500 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Organize */}
          <div>
            <h3 className="text-slate-900 font-semibold text-sm mb-4 uppercase tracking-wider">Organize</h3>
            <ul className="space-y-3">
              {[
                { href: "/auth/register", label: "Create Account" },
                { href: "/dashboard/events/create", label: "Create Event" },
                { href: "/dashboard", label: "Dashboard" },
                { href: "/pricing", label: "Pricing" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-600 hover:text-sky-500 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-slate-900 font-semibold text-sm mb-4 uppercase tracking-wider">Newsletter</h3>
            <p className="text-sm text-slate-600 mb-4">
              Subscribe to get updates on the latest events and features.
            </p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                required
              />
              <button 
                type="submit" 
                className="w-full bg-sky-500 hover:bg-sky-600 text-white font-medium text-sm py-2 rounded-lg transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">© 2024 Sengz Global Express. All rights reserved. | +232 79 711525</p>
          <div className="flex items-center gap-3">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 rounded-full bg-sky-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-sky-500 transition-all">
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
