import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import StatsCard from "@/components/StatsCard";
import Link from "next/link";
import { formatDate, formatCurrency } from "@/lib/utils";
import {
  Ticket,
  Calendar,
  DollarSign,
  Users,
  Plus,
  ScanLine,
  Eye,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

async function getDashboardData(userId: string) {
  const [events, totalTickets, revenue] = await Promise.all([
    prisma.event.findMany({
      where: { creatorId: userId },
      include: { tickets: { include: { payment: true } }, category: true },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
    prisma.ticket.count({ where: { event: { creatorId: userId } } }),
    prisma.payment.aggregate({
      _sum: { amount: true },
      where: { status: "COMPLETED", ticket: { event: { creatorId: userId } } },
    }),
  ]);

  return { events, totalTickets, revenue: revenue._sum.amount || 0 };
}

const statusColors: Record<string, string> = {
  PUBLISHED: "badge-green",
  DRAFT: "badge-gray",
  CANCELLED: "badge-red",
  COMPLETED: "badge-violet",
};

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/auth/login");

  const { events, totalTickets, revenue } = await getDashboardData(session.user.id!);

  const stats = [
    { title: "My Events", value: events.length, icon: <Calendar className="w-5 h-5" />, color: "violet" as const },
    { title: "Tickets Sold", value: totalTickets, icon: <Ticket className="w-5 h-5" />, color: "blue" as const },
    { title: "Total Revenue", value: formatCurrency(revenue), icon: <DollarSign className="w-5 h-5" />, color: "green" as const },
    { title: "Attendees", value: totalTickets, icon: <Users className="w-5 h-5" />, color: "blue" as const },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-white">
              Welcome back, <span className="gradient-text">{session.user.name?.split(" ")[0]}</span> 👋
            </h1>
            <p className="text-purple-400 text-sm mt-1">Manage your events and track sales</p>
          </div>
          <div className="flex gap-3">
            <Link href="/dashboard/scan" className="btn-outline py-2.5 text-sm">
              <ScanLine className="w-4 h-4" /> Scan Tickets
            </Link>
            <Link href="/dashboard/events/create" className="btn-gold py-2.5 text-sm">
              <Plus className="w-4 h-4" /> Create Event
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat) => (
            <StatsCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Events Table */}
        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-bold text-white">My Events</h2>
            <Link href="/dashboard/events/create" className="btn-primary py-2 text-xs">
              <Plus className="w-3.5 h-3.5" /> New Event
            </Link>
          </div>

          {events.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 text-purple-700 mx-auto mb-3" />
              <p className="text-white font-semibold mb-1">No events yet</p>
              <p className="text-purple-400 text-sm mb-4">Create your first event to start selling tickets</p>
              <Link href="/dashboard/events/create" className="btn-gold py-2.5 text-sm">
                <Plus className="w-4 h-4" /> Create Event
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-purple-400 uppercase tracking-wider border-b border-purple-900/40">
                    <th className="pb-3 pr-4">Event</th>
                    <th className="pb-3 pr-4">Date</th>
                    <th className="pb-3 pr-4">Tickets</th>
                    <th className="pb-3 pr-4">Revenue</th>
                    <th className="pb-3 pr-4">Status</th>
                    <th className="pb-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-900/20">
                  {events.map((event) => {
                    const eventRevenue = event.tickets
                      .flatMap((t) => t.payment?.amount || 0)
                      .reduce((a, b) => a + b, 0);
                    return (
                      <tr key={event.id} className="hover:bg-purple-900/10 transition-colors">
                        <td className="py-3 pr-4">
                          <p className="text-white font-medium line-clamp-1">{event.title}</p>
                          <p className="text-purple-400 text-xs">{event.location}</p>
                        </td>
                        <td className="py-3 pr-4 text-purple-300 whitespace-nowrap">
                          {formatDate(event.eventDate, "MMM d, yyyy")}
                        </td>
                        <td className="py-3 pr-4 text-white font-semibold">{event.tickets.length}</td>
                        <td className="py-3 pr-4 text-amber-400 font-semibold">
                          {formatCurrency(eventRevenue)}
                        </td>
                        <td className="py-3 pr-4">
                          <span className={statusColors[event.status] || "badge-gray"}>
                            {event.status}
                          </span>
                        </td>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <Link
                              href={`/dashboard/events/${event.id}`}
                              className="p-1.5 rounded-lg hover:bg-purple-900/30 text-purple-400 hover:text-white transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
