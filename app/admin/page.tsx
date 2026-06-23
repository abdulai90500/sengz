import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import StatsCard from "@/components/StatsCard";
import Link from "next/link";
import { formatDate, formatCurrency } from "@/lib/utils";
import {
  Users,
  Calendar,
  Ticket,
  DollarSign,
  Shield,
  CheckCircle,
  XCircle,
  Globe,
  ArrowUpRight,
} from "lucide-react";

async function getAdminData() {
  const [
    userCount,
    eventCount,
    ticketCount,
    revenue,
    recentUsers,
    recentEvents,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.event.count(),
    prisma.ticket.count(),
    prisma.payment.aggregate({
      _sum: { amount: true },
      where: { status: "COMPLETED" },
    }),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    }),
    prisma.event.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      include: {
        creator: { select: { name: true } },
        tickets: { select: { id: true } },
      },
    }),
  ]);

  return {
    stats: {
      users: userCount,
      events: eventCount,
      tickets: ticketCount,
      revenue: revenue._sum.amount || 0,
    },
    recentUsers,
    recentEvents,
  };
}

const roleColors: Record<string, string> = {
  ADMIN: "badge-gold",
  ORGANIZER: "badge-violet",
  USER: "badge-gray",
};

const statusColors: Record<string, string> = {
  PUBLISHED: "badge-green",
  DRAFT: "badge-gray",
  CANCELLED: "badge-red",
  COMPLETED: "badge-violet",
};

export default async function AdminPage() {
  const session = await auth();
  const role = (session?.user as { role?: string })?.role;

  if (!session?.user || role !== "ADMIN") {
    redirect("/");
  }

  const { stats, recentUsers, recentEvents } = await getAdminData();

  const statsCards = [
    { title: "Total Users", value: stats.users, icon: <Users className="w-5 h-5" />, color: "violet" as const },
    { title: "Total Events", value: stats.events, icon: <Calendar className="w-5 h-5" />, color: "blue" as const },
    { title: "Tickets Sold", value: stats.tickets, icon: <Ticket className="w-5 h-5" />, color: "blue" as const },
    { title: "Total Revenue", value: formatCurrency(stats.revenue), icon: <DollarSign className="w-5 h-5" />, color: "green" as const },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center glow">
            <Shield className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white">Admin Dashboard</h1>
            <p className="text-purple-400 text-sm">Platform overview and management</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {statsCards.map((s) => (
            <StatsCard key={s.title} {...s} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <div className="card">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-violet-400" /> Recent Users
              </h2>
              <span className="text-xs text-purple-400">{stats.users} total</span>
            </div>
            <div className="space-y-3">
              {recentUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between py-2 border-b border-purple-900/20 last:border-0">
                  <div>
                    <p className="text-sm text-white font-medium">{user.name || "—"}</p>
                    <p className="text-xs text-purple-400">{user.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={roleColors[user.role] || "badge-gray"}>{user.role}</span>
                    <span className="text-xs text-purple-500">{formatDate(user.createdAt, "MMM d")}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Events */}
          <div className="card">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" /> Recent Events
              </h2>
              <span className="text-xs text-purple-400">{stats.events} total</span>
            </div>
            <div className="space-y-3">
              {recentEvents.map((event) => (
                <div key={event.id} className="flex items-center justify-between py-2 border-b border-purple-900/20 last:border-0">
                  <div>
                    <Link href={`/dashboard/events/${event.id}`} className="text-sm text-white font-medium hover:text-amber-400 transition-colors line-clamp-1 flex items-center gap-1">
                      {event.title} <ArrowUpRight className="w-3 h-3 inline shrink-0" />
                    </Link>
                    <p className="text-xs text-purple-400">
                      by {event.creator.name} · {event.tickets.length} tickets
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={statusColors[event.status] || "badge-gray"}>{event.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="mt-6 card">
          <h2 className="text-base font-bold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Browse Events", href: "/events", icon: Globe },
              { label: "Scan Tickets", href: "/dashboard/scan", icon: Ticket },
              { label: "Create Event", href: "/dashboard/events/create", icon: Calendar },
              { label: "My Dashboard", href: "/dashboard", icon: Shield },
            ].map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-purple-800/30 hover:border-purple-600/50 hover:bg-purple-900/20 transition-all text-center"
              >
                <action.icon className="w-5 h-5 text-amber-400" />
                <span className="text-xs text-purple-200 font-medium">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
