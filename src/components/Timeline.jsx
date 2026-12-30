
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  Star,
  ArrowUpRight,
  ImageOff,
} from "lucide-react";

function TimelineCard({ trip, index }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className="relative pl-12 sm:pl-16 pb-12 group"
      style={{
        animation: "timelineEnter 0.7s ease-out both",
        animationDelay: `${index * 150}ms`,
      }}
    >
      {/* Animated Timeline Dot */}
      <div className="absolute left-[9px] sm:left-[17px] top-5 z-10">
        <div className="relative flex items-center justify-center w-5 h-5">
          <span className="absolute w-full h-full rounded-full bg-[#315c43]/20 dark:bg-emerald-400/20 animate-ping" />
          <span className="relative w-3.5 h-3.5 rounded-full bg-[#315c43] dark:bg-emerald-400 border-[3px] border-white dark:border-slate-950 shadow-md" />
        </div>
      </div>

      {/* Trip Card */}
      <article className="bg-white dark:bg-slate-900 border border-[#e9e5da] dark:border-slate-800 rounded-[1.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">

        {/* Image */}
        <div className="relative h-52 sm:h-64 overflow-hidden">
          {imageError || !trip.coverImage ? (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#f0eee6] dark:bg-slate-800 text-slate-400">
              <ImageOff size={36} />
              <p className="text-sm mt-2">Image unavailable</p>
            </div>
          ) : (
            <img
              src={trip.coverImage}
              alt={trip.title}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

          <span className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/85 backdrop-blur-md text-[#315c43] dark:text-emerald-300 text-xs font-semibold px-4 py-2 rounded-full">
            {trip.category}
          </span>

          <div className="absolute bottom-4 left-5 right-5">
            <p className="text-white text-sm flex items-center gap-2">
              <MapPin size={15} />
              {trip.place}, {trip.country}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-2xl font-serif text-slate-900 dark:text-white">
                {trip.title}
              </h3>

              <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mt-3">
                <CalendarDays size={16} className="text-[#9b8052]" />
                {trip.startDate} — {trip.endDate}
              </p>
            </div>

            <div className="flex items-center gap-1 bg-[#f5f2e9] dark:bg-slate-800 px-3 py-2 rounded-full shrink-0">
              <Star size={15} fill="currentColor" className="text-amber-500" />
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {trip.rating}/5
              </span>
            </div>
          </div>

          <div className="border-t border-[#eeeae0] dark:border-slate-800 my-5" />

          <Link
            to={`/trip/${trip.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#315c43] dark:text-emerald-400 hover:gap-4 transition-all duration-300"
          >
            Explore this journey
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </article>
    </div>
  );
}

function Timeline({ trips }) {
  const sortedTrips = [...trips].sort(
    (a, b) => new Date(a.startDate) - new Date(b.startDate)
  );

  if (sortedTrips.length === 0) {
    return (
      <div className="text-center py-16 text-slate-500 dark:text-slate-400">
        No journeys available in your timeline yet.
      </div>
    );
  }

  return (
    <div className="relative max-w-3xl mx-auto py-6">

      {/* Glowing Timeline Line */}
      <div className="absolute left-[17px] sm:left-[25px] top-6 bottom-12 w-[2px] bg-gradient-to-b from-[#315c43] via-[#8ba68f] to-[#d9e5d9] dark:from-emerald-400 dark:via-emerald-800 dark:to-slate-800" />

      {/* Timeline Cards */}
      {sortedTrips.map((trip, index) => (
        <TimelineCard
          key={trip.id}
          trip={trip}
          index={index}
        />
      ))}

    </div>
  );
}

export default Timeline;
