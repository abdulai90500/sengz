import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import { formatDateTime, formatCurrency } from "@/lib/utils";
import { Ticket, Calendar, MapPin, User, Mail, CheckCircle, XCircle, Download } from "lucide-react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "Your Ticket – Sengz Global Express",
};

export default async function TicketPage({ params }: Props) {
  const { id } = await params;

  let ticket;
  try {
    ticket = await prisma.ticket.findUnique({
      where: { id },
      include: {
        event: { include: { category: true } },
        payment: true,
      },
    });
  } catch {
    ticket = null;
  }

  if (!ticket) notFound();

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-lg mx-auto px-4 pt-28 pb-20">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-white">Your Ticket</h1>
          <p className="text-purple-400 text-sm mt-1">Show this QR code at the entrance</p>
        </div>

        {/* Ticket Card */}
        <div className="glass-card rounded-3xl overflow-hidden border border-purple-700/40 shadow-2xl shadow-purple-900/30">
          {/* Top header */}
          <div className="gradient-brand px-6 py-5 flex items-center justify-between">
            <div>
              <p className="text-amber-400 font-black text-xl tracking-widest">GLOBAL EXPRESS</p>
              <p className="text-purple-200 text-xs">Event Ticket</p>
            </div>
            <Ticket className="w-8 h-8 text-amber-400 opacity-70" />
          </div>

          {/* Dashed separator */}
          <div className="relative border-t-2 border-dashed border-purple-800/60 mx-6">
            <div className="absolute -top-3 -left-10 w-6 h-6 rounded-full bg-[#0a0014]" />
            <div className="absolute -top-3 -right-10 w-6 h-6 rounded-full bg-[#0a0014]" />
          </div>

          {/* QR Code */}
          <div className="px-6 py-6 text-center">
            {ticket.qrCode ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={ticket.qrCode}
                alt="Ticket QR Code"
                className="w-48 h-48 mx-auto rounded-xl border-4 border-violet-700/50"
              />
            ) : (
              <div className="w-48 h-48 mx-auto rounded-xl bg-purple-900/40 flex items-center justify-center">
                <p className="text-purple-400 text-xs">QR Code unavailable</p>
              </div>
            )}
            <p className="text-purple-400 text-xs mt-3 font-mono">{ticket.ticketNumber}</p>
          </div>

          {/* Dashed separator */}
          <div className="relative border-t-2 border-dashed border-purple-800/60 mx-6">
            <div className="absolute -top-3 -left-10 w-6 h-6 rounded-full bg-[#0a0014]" />
            <div className="absolute -top-3 -right-10 w-6 h-6 rounded-full bg-[#0a0014]" />
          </div>

          {/* Event details */}
          <div className="px-6 py-5 space-y-3">
            <h2 className="text-lg font-bold text-white leading-tight">{ticket.event.title}</h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-purple-300">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  {formatDateTime(ticket.event.eventDate)}
                </div>
                <div className="flex items-center gap-2 text-xs text-purple-300">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  {ticket.event.location}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-purple-300">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  {ticket.buyerName}
                </div>
                <div className="flex items-center gap-2 text-xs text-purple-300">
                  <Mail className="w-3.5 h-3.5 text-amber-400" />
                  {ticket.buyerEmail}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-purple-900/30">
              <div className="flex items-center gap-2">
                {ticket.scanned ? (
                  <span className="badge-red flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Used
                  </span>
                ) : (
                  <span className="badge-green flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Valid
                  </span>
                )}
                {ticket.payment && (
                  <span className={ticket.payment.status === "COMPLETED" ? "badge-green" : "badge-gold"}>
                    {ticket.payment.status}
                  </span>
                )}
              </div>
              <p className="text-amber-400 font-bold text-sm">
                {ticket.event.price === 0 ? "FREE" : formatCurrency(ticket.event.price, ticket.event.currency)}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 pb-5 text-center">
            <p className="text-purple-500 text-xs">Sengz Global Express · +232 79 711525 · sengz.com</p>
          </div>
        </div>

        <p className="text-center text-purple-500 text-xs mt-4">
          A copy has been sent to {ticket.buyerEmail}
        </p>
      </div>
    </main>
  );
}
