"use client";

import { useState } from "react";
import { 
  FileText, 
  AlertTriangle, 
  Lightbulb, 
  TrendingUp, 
  DollarSign, 
  Compass, 
  ShieldAlert, 
  Users, 
  Smartphone,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  MapPin,
  Mail,
  Phone
} from "lucide-react";

type TabId = "summary" | "problem-solution" | "market-business" | "financials-roadmap" | "team-risk";

export default function ProposalSection() {
  const [activeTab, setActiveTab] = useState<TabId>("summary");

  const tabs: { id: TabId; label: string; icon: any }[] = [
    { id: "summary", label: "Executive Summary", icon: FileText },
    { id: "problem-solution", label: "Problem & Solution", icon: Lightbulb },
    { id: "market-business", label: "Market & Business Model", icon: TrendingUp },
    { id: "financials-roadmap", label: "Roadmap & Financials", icon: DollarSign },
    { id: "team-risk", label: "Team & Risk Analysis", icon: Users },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-16" id="about">
      <div className="text-center mb-16">
        <span className="text-sky-500 font-semibold text-sm uppercase tracking-wider block mb-2">Project Proposal</span>
        <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4 tracking-tight">
          GLOBAL EXPRESS TICKETS SL LTD
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-base sm:text-lg">
          Sierra Leone&apos;s Premier Digital Event Ticketing Platform. Building Freetown&apos;s digital infrastructure for the entertainment economy.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row min-h-[600px]">
        {/* Navigation Sidebar */}
        <div className="lg:w-80 bg-slate-50 border-r border-slate-200 p-6 flex flex-col justify-between">
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 mb-4">Proposal Chapters</p>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left text-sm font-medium transition-all ${
                    isActive 
                      ? "bg-sky-500 text-white shadow-md shadow-sky-500/15" 
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                  {tab.label}
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto text-white" />}
                </button>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 text-slate-400 text-xs">
            <p className="font-semibold text-slate-600 mb-1">Global Express Tickets SL Ltd</p>
            <p>Freetown, Sierra Leone</p>
            <p>Prepared: June 2026</p>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 lg:p-12 overflow-y-auto max-h-[700px] no-scrollbar">
          {/* TAB 1: EXECUTIVE SUMMARY */}
          {activeTab === "summary" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">Executive Summary</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  Global Express Tickets SL Ltd is a proposed Private Limited Company that will revolutionize event ticketing in Sierra Leone by providing a secure, mobile-first digital platform connecting event organizers, venues, and attendees. Building on the explosive growth of Afrobeats concerts, beach parties, and premium nightlife events in Freetown — led by promoters like Sengz Global Express — our platform addresses a critical market gap: the absence of a professional, locally-integrated digital ticketing infrastructure.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-6">
                  <h4 className="font-bold text-slate-900 text-sm mb-2">Market Valuation</h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    The global online event ticketing market is valued at <strong>$64.52 billion in 2025</strong> and projected to reach <strong>$89.58 billion by 2032</strong> at a 4.8% CAGR. 
                  </p>
                </div>
                <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-6">
                  <h4 className="font-bold text-slate-900 text-sm mb-2">Local Opportunity</h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    In Africa, where mobile penetration and digital payments are accelerating, Sierra Leone represents an untapped frontier with immense potential.
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                <h4 className="font-bold text-slate-900 text-sm mb-4">Why Now?</h4>
                <ul className="space-y-3 text-slate-600 text-xs">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                    <span><strong>Afrobeats Explosion:</strong> 400% growth in concert attendance; Burna Boy, Wizkid, Davido tours generate $10-40M per tour.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                    <span><strong>Digital Payments Maturing:</strong> UNCDF/BSL report shows accelerating digital financial service (DFS) adoption in Sierra Leone.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                    <span><strong>Post-Pandemic Live Events Rebound:</strong> Global live music sector growing to $31B by 2026.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                    <span><strong>Diaspora Engagement:</strong> December &quot;homecoming&quot; season represents a massive revenue opportunity.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                    <span><strong>First-Mover Advantage:</strong> No professional local competitor exists.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 2: PROBLEM & SOLUTION */}
          {activeTab === "problem-solution" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">The Problem</h3>
                <p className="text-slate-600 text-xs">Current event ticketing bottlenecks in Sierra Leone:</p>
              </div>

              <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="p-4 font-bold text-slate-700 w-1/3">Pain Point</th>
                      <th className="p-4 font-bold text-slate-700">Impact</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-4 font-semibold text-slate-900">Cash-only gate sales</td>
                      <td className="p-4 text-slate-600">Revenue leakage, no attendee data, long queues</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-slate-900">Manual guest lists</td>
                      <td className="p-4 text-slate-600">Fraud, duplicate entries, no real-time tracking</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-slate-900">No digital payment integration</td>
                      <td className="p-4 text-slate-600">Limited reach, exclusion of diaspora buyers</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-slate-900">Paper tickets</td>
                      <td className="p-4 text-slate-600">Easy to counterfeit, no analytics, environmental waste</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-slate-900">No platform for small promoters</td>
                      <td className="p-4 text-slate-600">Barrier to entry for emerging event organizers</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">The Solution</h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  A full-stack digital ticketing ecosystem designed specifically for the Sierra Leone market.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: "Mobile-First Ticketing", desc: "Progressive Web App (PWA) + native apps. 58.95% of ticketing transactions are mobile.", icon: Smartphone },
                    { title: "Multi-Channel Payments", desc: "Paystack SL, Orange Money, Afrimoney, card payments. Leverages local DFS ecosystem.", icon: DollarSign },
                    { title: "QR Code Tickets", desc: "HMAC-signed, tamper-proof QR codes. Eliminates fraud; works offline at venues.", icon: ShieldCheck },
                    { title: "Real-Time Analytics", desc: "Dashboard for organizers: sales tracking, demographic data, live check-ins.", icon: TrendingUp }
                  ].map((feat) => {
                    const FeatIcon = feat.icon;
                    return (
                      <div key={feat.title} className="p-5 border border-slate-200 rounded-2xl flex gap-4">
                        <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center flex-shrink-0">
                          <FeatIcon className="w-5 h-5 text-sky-500" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-xs mb-1">{feat.title}</h4>
                          <p className="text-slate-500 text-[11px] leading-relaxed">{feat.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Security Alert box */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex gap-4 items-start">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-emerald-900 text-xs mb-1">Server-Side Payment Security</h4>
                  <p className="text-emerald-700 text-[11px] leading-relaxed">
                    Following industry best practices, ticket issuance occurs only after server-side payment verification via Paystack webhooks and verify endpoints — never on client-side redirects.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: MARKET & BUSINESS MODEL */}
          {activeTab === "market-business" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">Target Market Segmentation</h3>
                <div className="border border-slate-200 rounded-2xl overflow-hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="p-4 font-bold text-slate-700 w-1/3">Segment</th>
                        <th className="p-4 font-bold text-slate-700">Description</th>
                        <th className="p-4 font-bold text-slate-700 text-right">Volume Potential</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-4 font-semibold text-slate-900">Major Promoters</td>
                        <td className="p-4 text-slate-600">Sengz Global Express, large concert promoters</td>
                        <td className="p-4 text-slate-900 font-medium text-right">50,000+ tickets</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-slate-900">Mid-Tier Organizers</td>
                        <td className="p-4 text-slate-600">Club nights, beach parties, corporate events</td>
                        <td className="p-4 text-slate-900 font-medium text-right">30,000+ tickets</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-slate-900">Venues</td>
                        <td className="p-4 text-slate-600">O&apos;Casey&apos;s, Papaya, stadium events, hotels</td>
                        <td className="p-4 text-slate-900 font-medium text-right">20,000+ tickets</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-slate-900">Community/Cultural</td>
                        <td className="p-4 text-slate-600">Ma Dengn Festival, Independence events</td>
                        <td className="p-4 text-slate-900 font-medium text-right">15,000+ tickets</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">Business Model & Revenue Streams</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {[
                    { title: "Service Fee (60%)", desc: "5-8% commission charge per ticket sold on our platform." },
                    { title: "Platform Fee (20%)", desc: "Monthly tiered subscription fees for active organizers." },
                    { title: "Premium Features (12%)", desc: "White-label customization, marketing boosts, and advanced metrics." },
                    { title: "Diaspora Transfer (8%)", desc: "FX margin charges on international payment conversions." }
                  ].map((stream) => (
                    <div key={stream.title} className="p-5 bg-slate-50 border border-slate-200 rounded-2xl">
                      <h4 className="font-bold text-slate-900 text-xs mb-1">{stream.title}</h4>
                      <p className="text-slate-600 text-[11px] leading-relaxed">{stream.desc}</p>
                    </div>
                  ))}
                </div>

                <h4 className="font-black text-slate-900 text-sm mb-4">Pricing Tiers for Organizers</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { name: "Starter", price: "Free", desc: "Up to 3 events, basic QR, email support" },
                    { name: "Professional", price: "SLE 500/mo", desc: "Unlimited events, analytics, priority support" },
                    { name: "Enterprise", price: "SLE 2,000/mo", desc: "White-label, API access, dedicated account manager" }
                  ].map((plan) => (
                    <div key={plan.name} className="p-6 border border-slate-200 rounded-2xl text-center flex flex-col justify-between">
                      <div>
                        <h5 className="font-bold text-slate-500 text-[11px] uppercase tracking-wider mb-2">{plan.name}</h5>
                        <p className="text-xl font-black text-slate-900 mb-3">{plan.price}</p>
                      </div>
                      <p className="text-slate-500 text-[10px] leading-relaxed">{plan.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ROADMAP & FINANCIALS */}
          {activeTab === "financials-roadmap" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">Startup Costs (Year 1)</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  {[
                    { label: "OARG Incorporation", cost: "SLE 4,000", usd: "$180" },
                    { label: "Business License", cost: "SLE 500", usd: "$22" },
                    { label: "Office Co-working", cost: "SLE 6,000", usd: "$260" },
                    { label: "MVP Development", cost: "SLE 25,000", usd: "$1,090" },
                    { label: "Gateway Setup", cost: "SLE 1,000", usd: "$44" },
                    { label: "Marketing Launch", cost: "SLE 10,000", usd: "$435" },
                    { label: "Working Capital", cost: "SLE 15,000", usd: "$650" },
                    { label: "Total Costs", cost: "~SLE 61,500", usd: "~$2,680", highlight: true }
                  ].map((item) => (
                    <div 
                      key={item.label} 
                      className={`p-4 border rounded-2xl text-center ${
                        item.highlight 
                          ? "bg-sky-500 text-white border-sky-600 shadow-md shadow-sky-500/10" 
                          : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      <p className={`text-[10px] font-semibold mb-1 ${item.highlight ? "text-sky-100" : "text-slate-500"}`}>{item.label}</p>
                      <p className={`text-base font-black ${item.highlight ? "text-white" : "text-slate-900"}`}>{item.cost}</p>
                      <p className={`text-[10px] ${item.highlight ? "text-sky-100" : "text-slate-400"}`}>{item.usd}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">Revenue Projections</h3>
                <div className="border border-slate-200 rounded-2xl overflow-hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="p-4 font-bold text-slate-700">Year</th>
                        <th className="p-4 font-bold text-slate-700 text-center">Events</th>
                        <th className="p-4 font-bold text-slate-700 text-center">Tickets Sold</th>
                        <th className="p-4 font-bold text-slate-700 text-right">Gross Ticket Value</th>
                        <th className="p-4 font-bold text-slate-700 text-right">Platform Revenue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      <tr>
                        <td className="p-4 font-bold text-slate-900">Year 1</td>
                        <td className="p-4 text-center">80</td>
                        <td className="p-4 text-center">12,000</td>
                        <td className="p-4 text-right">SLE 24M ($1M)</td>
                        <td className="p-4 text-right font-semibold text-slate-900">SLE 1.8M ($78,000)</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold text-slate-900">Year 2</td>
                        <td className="p-4 text-center">250</td>
                        <td className="p-4 text-center">45,000</td>
                        <td className="p-4 text-right">SLE 90M ($3.9M)</td>
                        <td className="p-4 text-right font-semibold text-slate-900">SLE 6.75M ($293,000)</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold text-slate-900">Year 3</td>
                        <td className="p-4 text-center">500</td>
                        <td className="p-4 text-center">100,000</td>
                        <td className="p-4 text-right">SLE 200M ($8.7M)</td>
                        <td className="p-4 text-right font-semibold text-slate-900">SLE 15M ($652,000)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">Implementation Roadmap</h3>
                <div className="space-y-4">
                  {[
                    { phase: "Phase 1: Foundation (M1-3)", list: ["Company registration at OARG Walpole Street, Freetown", "Open corporate bank account (GTBank/Rokel/UBA)", "Paystack SL onboarding & payment gateway configurations", "MVP engine + Progressive Web App development", "Beta test 3 pilot events with anchor promoters"] },
                    { phase: "Phase 2: Launch (M4-6)", list: ["Android & iOS app release", "Orange Money & Afrimoney mobile integration", "Targeting 50+ live events hosted on platform", "Focused marketing campaigns across Freetown nightlife"] },
                    { phase: "Phase 3: Scale (M7-12)", list: ["White-label service release (Anchor: Sengz)", "UK, US, Canada diaspora marketing and international card sales", "National expansion (Bo, Kenema, Makeni)", "NASSIT registration & regulatory compliance setup"] }
                  ].map((p, idx) => (
                    <div key={idx} className="p-5 border border-slate-200 rounded-2xl">
                      <h4 className="font-bold text-slate-900 text-xs mb-3 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-sky-50 text-sky-500 text-[10px] font-bold flex items-center justify-center border border-sky-100">{idx+1}</span>
                        {p.phase}
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-500 text-[10px]">
                        {p.list.map((item, idy) => (
                          <li key={idy} className="flex items-start gap-1.5">
                            <span className="text-sky-500 font-bold mt-0.5">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: TEAM & RISK ANALYSIS */}
          {activeTab === "team-risk" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">Team Structure</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { role: "CEO / Founder", resp: "Strategy, partnerships, anchor promoter relationships, investor relations.", phase: "Phase: Month 1" },
                    { role: "CTO / Tech Lead", resp: "Core engine code, payment gateway security, infrastructure scaling, mobile apps.", phase: "Phase: Month 1" },
                    { role: "Operations Manager", resp: "Organizer onboarding, event check-in coordination, physical support.", phase: "Phase: Month 2" },
                    { role: "Marketing Lead", resp: "Brand awareness, Freetown social campaigns, UK/US diaspora channels.", phase: "Phase: Month 2" }
                  ].map((member) => (
                    <div key={member.role} className="p-5 border border-slate-200 rounded-2xl">
                      <h4 className="font-bold text-slate-900 text-xs mb-1">{member.role}</h4>
                      <p className="text-slate-500 text-[10px] mb-2 leading-relaxed">{member.resp}</p>
                      <span className="text-[9px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">{member.phase}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">Risk & Mitigation</h3>
                <div className="border border-slate-200 rounded-2xl overflow-hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="p-4 font-bold text-slate-700">Identified Risk</th>
                        <th className="p-4 font-bold text-slate-700 text-center">Likelihood</th>
                        <th className="p-4 font-bold text-slate-700 text-center">Impact</th>
                        <th className="p-4 font-bold text-slate-700">Mitigation Strategy</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      <tr>
                        <td className="p-4 font-semibold text-slate-900">Low digital literacy</td>
                        <td className="p-4 text-center">Medium</td>
                        <td className="p-4 text-center text-red-500 font-medium">High</td>
                        <td className="p-4">USSD fallback codes, simplified WhatsApp Bot purchases, agent-assisted sales points</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-slate-900">Poor internet at venues</td>
                        <td className="p-4 text-center">High</td>
                        <td className="p-4 text-center text-red-500 font-medium">High</td>
                        <td className="p-4">Offline QR scanner validation codes, local guest-list caching in scanner apps</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-slate-900">Payment fraud/chargebacks</td>
                        <td className="p-4 text-center">Medium</td>
                        <td className="p-4 text-center text-amber-500 font-medium">Medium</td>
                        <td className="p-4">Automated server-side webhook checks, IP geolocation tracking, 3D secure mandates</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-slate-900">Competition from informal cash</td>
                        <td className="p-4 text-center">High</td>
                        <td className="p-4 text-center text-amber-500 font-medium">Medium</td>
                        <td className="p-4">Provide promoters with analytics, customer demographic insight profiles, fast checkout</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Call to Action Box */}
              <div className="bg-sky-500 rounded-2xl p-6 text-white shadow-lg shadow-sky-500/10">
                <h4 className="font-black text-base mb-2">Platform Seed & Partners Call</h4>
                <p className="text-sky-100 text-xs mb-4 leading-relaxed">
                  Global Express Tickets SL Ltd is positioned to become the definitive digital infrastructure for Sierra Leone&apos;s entertainment economy.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                  <div className="bg-white/10 rounded-xl p-4 border border-white/15">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-sky-200">Seed Funding</p>
                    <p className="text-xs font-semibold text-white mt-1">Seeking $15K - $25K for Year 1 MVP development.</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 border border-white/15">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-sky-200">Partnerships</p>
                    <p className="text-xs font-semibold text-white mt-1">Seeking large venues and promoters (e.g. Sengz).</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 border border-white/15">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-sky-200">Technical Co-Founder</p>
                    <p className="text-xs font-semibold text-white mt-1">Full-stack dev with API payment integration focus.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
