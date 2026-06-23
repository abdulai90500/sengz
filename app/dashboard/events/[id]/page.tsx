import { auth } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { formatDate, formatCurrency, formatDateTime } from "@/lib/utils";
import { ArrowLeft, Users, DollarSign, CheckCircle, XCircle, Mail, Phone, Edit, Eye, Globe } from "lucide-react";
import EventPublishButton from "./EventPublishButton";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EventManagePage({ params }: Props) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) redirect("/auth/login");

  let event;
  try {
    event = await prisma.event.findUnique({
      where: { id },
      include: {
        category: true,
        tickets: {
          include: { payment: true },
          orderBy: { createdAt: "desc" },
        },
      },
    });
  } catch {
    event = null;
  }

  if (!event) notFound();

  const role = (session.user as { role?: string }).role;
  if (event.creatorId !== session.user.id && role !== "ADMIN") {
    redirect("/dashboard");
  }

  const revenue = event.tickets
    .flatMap((t) => t.payment?.status === "COMPLETED" ? [t.payment.amount] : [])
    .reduce((a, b) => a + b, 0);

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 pt-24 pb-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-start gap-3">
            <Link href="/dashboard" className="p-2 rounded-xl hover:bg-purple-900/30 text-purple-400 mt-1">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-black text-white">{event.title}</h1>
                <span className={
                  event.status === "PUBLISHED" ? "badge-green" :
                  event.status === "DRAFT" ? "badge-gray" :
                  event.status === "CANCELLED" ? "badge-red" : "badge-violet"
                }>{event.status}</span>
              </div>
              <p className="text-purple-400 text-sm">{event.location} · {formatDate(event.eventDate)}</p>
            </div>
          </div>

          <div className="flex gap-2">
            {event.status === "PUBLISHED" && (
              <Link href={`/events/${event.id}`} target="_blank" className="btn-outline py-2 text-xs">
                <Globe className="w-3.5 h-3.5" /> View Public
              </Link>
            )}
            <EventPublishButton eventId={event.id} currentStatus={event.status} />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="card text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Users className="w-4 h-4 text-violet-400" />
              <p className="text-2xl font-black text-white">{event.tickets.length}</p>
            </div>
            <p className="text-xs text-purple-400 uppercase tracking-wider">Tickets Sold</p>
            {event.capacity && (
              <p className="text-xs text-purple-500 mt-1">of {event.capacity}</p>
            )}
          </div>
          <div className="card text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <DollarSign className="w-4 h-4 text-amber-400" />
              <p className="text-2xl font-black text-amber-400">{formatCurrency(revenue)}</p>
            </div>
            <p className="text-xs text-purple-400 uppercase tracking-wider">Revenue</p>
          </div>
          <div className="card text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <p className="text-2xl font-black text-white">
                {event.tickets.filter((t) => t.scanned).length}
              </p>
            </div>
            <p className="text-xs text-purple-400 uppercase tracking-wider">Checked In</p>
          </div>
        </div>

        {/* Attendees List */}
        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-bold text-white">Attendees</h2>
            <span className="text-xs text-purple-400">{event.tickets.length} registered</span>
          </div>

          {event.tickets.length === 0 ? (
            <div className="text-center py-10">
              <Users className="w-10 h-10 text-purple-700 mx-auto mb-3" />
              <p className="text-purple-400 text-sm">No tickets sold yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-purple-400 uppercase tracking-wider border-b border-purple-900/40">
                    <th className="pb-3 pr-4">Name</th>
                    <th className="pb-3 pr-4">Email</th>
                    <th className="pb-3 pr-4">Ticket #</th>
                    <th className="pb-3 pr-4">Payment</th>
                    <th className="pb-3 pr-4">Check-in</th>
                    <th className="pb-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-900/20">
                  {event.tickets.map((ticket) => (
                    <tr key={ticket.id} className="hover:bg-purple-900/10 transition-colors">
                      <td className="py-3 pr-4 text-white font-medium">{ticket.buyerName}</td>
                      <td className="py-3 pr-4">
                        <a href={`mailto:${ticket.buyerEmail}`} className="text-purple-300 hover:text-amber-400 flex items-center gap-1 text-xs">
                          <Mail className="w-3 h-3" /> {ticket.buyerEmail}
                        </a>
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs text-purple-300">{ticket.ticketNumber}</td>
                      <td className="py-3 pr-4">
                        <span className={
                          ticket.payment?.status === "COMPLETED" ? "badge-green" :
                          ticket.payment?.status === "PENDING" ? "badge-gold" :
                          "badge-gray"
                        }>
                          {ticket.payment?.status || "FREE"}
                        </span>
                      </td>
                      <td className="py-3 pr-4">
                        {ticket.scanned ? (
                          <span className="flex items-center gap-1 text-emerald-400 text-xs">
                            <CheckCircle className="w-3.5 h-3.5" /> Checked In
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-purple-500 text-xs">
                            <XCircle className="w-3.5 h-3.5" /> Pending
                          </span>
                        )}
                      </td>
                      <td className="py-3 text-xs text-purple-400">
                        {formatDate(ticket.createdAt, "MMM d")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
