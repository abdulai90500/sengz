"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import {
  Ticket,
  LayoutDashboard,
  Shield,
  LogIn,
  LogOut,
  User,
  Menu,
  X,
  Phone,
  ChevronDown,
} from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const role = (session?.user as { role?: string })?.role;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/40 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center glow">
              <Ticket className="w-4 h-4 text-amber-400" />
            </div>
            <span className="text-xl font-black tracking-widest gradient-text">Sengz GLOBAL EXPRESS</span>
          </Link>

          {/* Desktop Nav (Centered) */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-6">
            <Link href="/" className="text-sm font-medium text-slate-800 hover:text-sky-500 transition-colors">
              Home
            </Link>
            <Link href="/#about" className="text-sm font-medium text-slate-800 hover:text-sky-500 transition-colors">
              About
            </Link>
            <Link href="/#services" className="text-sm font-medium text-slate-800 hover:text-sky-500 transition-colors">
              Services
            </Link>
            <Link href="/#contact" className="text-sm font-medium text-slate-800 hover:text-sky-500 transition-colors">
              Contact
            </Link>
            {session && (
              <Link href="/dashboard" className="text-sm font-medium text-purple-100 hover:text-amber-400 transition-colors flex items-center gap-1.5">
                Dashboard
              </Link>
            )}
            {role === "ADMIN" && (
              <Link href="/admin" className="text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1.5">
                Admin
              </Link>
            )}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+23279711525"
              className="flex items-center gap-1.5 text-xs text-purple-300 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              +232 79 711525
            </a>

            {session ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl glass-card hover:border-purple-500/50 transition-all text-sm"
                >
                  <div className="w-6 h-6 rounded-full gradient-brand flex items-center justify-center">
                    <User className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-purple-100">{session.user?.name?.split(" ")[0]}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-purple-400" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 top-12 w-48 glass-card rounded-xl border border-purple-700/40 shadow-2xl py-1 z-50">
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-purple-200 hover:bg-purple-900/40 transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <hr className="border-purple-800/40 my-1" />
                    <button
                      onClick={() => { signOut(); setUserMenuOpen(false); }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-400 hover:bg-red-900/20 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/auth/login" className="px-5 py-2 text-sm font-medium text-white bg-amber-500 hover:bg-amber-600 rounded-lg transition-colors">
                  Login
                </Link>
                <Link href="/auth/register" className="px-5 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-purple-300 hover:bg-purple-900/30"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-card border-t border-purple-900/30 px-4 py-4 space-y-2">
          <Link href="/events" className="block px-4 py-2.5 text-sm text-purple-200 hover:bg-purple-900/30 rounded-lg">Browse Events</Link>
          {session && (
            <Link href="/dashboard" className="block px-4 py-2.5 text-sm text-purple-200 hover:bg-purple-900/30 rounded-lg">Dashboard</Link>
          )}
          {role === "ADMIN" && (
            <Link href="/admin" className="block px-4 py-2.5 text-sm text-amber-400 hover:bg-amber-900/20 rounded-lg">Admin Panel</Link>
          )}
          <hr className="border-purple-800/40" />
          {session ? (
            <button
              onClick={() => signOut()}
              className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-900/20 rounded-lg"
            >
              Sign Out
            </button>
          ) : (
            <div className="flex gap-2">
              <Link href="/auth/login" className="flex-1 btn-outline py-2 text-xs justify-center">Sign In</Link>
              <Link href="/auth/register" className="flex-1 btn-primary py-2 text-xs justify-center">Register</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
