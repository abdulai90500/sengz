import Link from "next/link";
import { Calendar, MapPin, Clock, Tag } from "lucide-react";
import { formatDate, formatCurrency } from "@/lib/utils";

interface EventCardProps {
  id: string;
  title: string;
  description: string;
  location: string;
  eventDate: Date | string;
  price: number;
  currency?: string;
  image?: string | null;
  category?: { name: string } | null;
  ticketCount?: number;
  capacity?: number | null;
}

export default function EventCard({
  id,
  title,
  description,
  location,
  eventDate,
  price,
  currency = "USD",
  image,
  category,
  ticketCount = 0,
  capacity,
}: EventCardProps) {
  const availablePercentage = capacity ? Math.round(((capacity - ticketCount) / capacity) * 100) : null;

  return (
    <Link href={`/events/${id}`} className="block group">
      <div className="card overflow-hidden h-full flex flex-col group-hover:border-purple-500/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:shadow-purple-900/30">
        {/* Image */}
        <div className="relative h-44 overflow-hidden rounded-xl mb-4 -mx-6 -mt-6">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full gradient-brand flex items-center justify-center">
              <Calendar className="w-12 h-12 text-amber-400 opacity-60" />
            </div>
          )}
          {category && (
            <div className="absolute top-3 left-3">
              <span className="badge-violet">{category.name}</span>
            </div>
          )}
          <div className="absolute top-3 right-3">
            <span className={price === 0 ? "badge-green" : "badge-gold"}>
              {price === 0 ? "FREE" : formatCurrency(price, currency)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-2">
          <h3 className="font-bold text-white text-base leading-tight line-clamp-2 group-hover:text-purple-200 transition-colors">
            {title}
          </h3>
          <p className="text-purple-300 text-xs leading-relaxed line-clamp-2">{description}</p>

          <div className="mt-auto pt-3 space-y-1.5 border-t border-purple-900/30">
            <div className="flex items-center gap-1.5 text-xs text-purple-400">
              <Calendar className="w-3.5 h-3.5 text-amber-400/70" />
              {formatDate(eventDate)}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-purple-400">
              <Clock className="w-3.5 h-3.5 text-amber-400/70" />
              {new Date(eventDate).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-purple-400">
              <MapPin className="w-3.5 h-3.5 text-amber-400/70" />
              <span className="truncate">{location}</span>
            </div>
          </div>

          {availablePercentage !== null && (
            <div className="mt-2">
              <div className="flex justify-between text-xs text-purple-400 mb-1">
                <span>{ticketCount} sold</span>
                <span>{capacity! - ticketCount} left</span>
              </div>
              <div className="h-1.5 bg-purple-900/50 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${100 - availablePercentage}%`,
                    background: "linear-gradient(90deg, #4F0080, #F5A623)",
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
