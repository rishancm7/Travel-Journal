
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Star,
  ArrowUpRight,
  Pencil,
  ImageOff
} from "lucide-react";

function TripCard({ trip }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group bg-white dark:bg-slate-900 rounded-[1.5rem] overflow-hidden border border-[#e9e5da] dark:border-slate-800 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">

      {/* Destination Image */}
      <div className="relative overflow-hidden h-64">

        {imageError || !trip.coverImage ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#f0eee6] dark:bg-slate-800 text-slate-400">
            <ImageOff size={38} />
            <p className="text-sm mt-3">Image unavailable</p>
          </div>
        ) : (
          <img
            src={trip.coverImage}
            alt={trip.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        )}

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />

        {/* Category */}
        <span className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/85 backdrop-blur-md text-[#315c43] dark:text-emerald-300 text-xs font-semibold tracking-wide px-4 py-2 rounded-full">
          {trip.category}
        </span>

        {/* Rating */}
        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-white/90 dark:bg-slate-900/85 backdrop-blur-md px-3 py-2 rounded-full">
          <Star size={15} fill="currentColor" className="text-amber-500" />
          <span className="text-sm font-semibold text-slate-800 dark:text-white">
            {trip.rating}/5
          </span>
        </div>

      </div>

      {/* Card Information */}
      <div className="p-5 sm:p-6">

        {/* Location */}
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-[#9b8052] dark:text-amber-400">
          <MapPin size={14} />
          {trip.place}, {trip.country}
        </p>

        {/* Title */}
        <h3 className="text-2xl font-serif text-slate-900 dark:text-white mt-3 line-clamp-1">
          {trip.title}
        </h3>

        {/* Date */}
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          {trip.startDate} — {trip.endDate}
        </p>

        {/* Divider */}
        <div className="border-t border-[#eeeae0] dark:border-slate-800 my-5" />

        {/* Actions */}
        <div className="flex items-center gap-3">

          <Link
            to={`/trip/${trip.id}`}
            className="flex-1 flex items-center justify-center gap-2 bg-[#244b38] hover:bg-[#173d2c] text-white py-3 rounded-xl text-sm font-semibold transition"
          >
            Explore Trip
            <ArrowUpRight size={17} />
          </Link>

          <Link
            to={`/edit/${trip.id}`}
            aria-label={`Edit ${trip.title}`}
            className="flex items-center justify-center w-12 h-12 rounded-xl border border-[#e5e0d5] dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-[#f0eee6] dark:hover:bg-slate-800 transition"
          >
            <Pencil size={17} />
          </Link>

        </div>

      </div>
    </article>
  );
}

export default TripCard;
