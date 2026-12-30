
import { Link } from "react-router-dom";
import { Compass, MapPin, ArrowLeft, Plane } from "lucide-react";

function NotFound() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center px-5 py-16 bg-[#f8f7f2] dark:bg-slate-950">
      <div className="max-w-2xl w-full text-center">

        {/* Illustration */}
        <div className="relative w-48 h-48 mx-auto mb-8 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[#e9eee7] dark:bg-slate-800" />

          <Compass
            size={110}
            strokeWidth={1}
            className="relative text-[#315c43] dark:text-emerald-400"
          />

          <div className="absolute top-2 right-3 bg-white dark:bg-slate-900 p-3 rounded-full shadow-lg">
            <Plane
              size={25}
              className="text-[#b18b52] -rotate-12"
            />
          </div>

          <div className="absolute bottom-3 left-2 bg-white dark:bg-slate-900 p-3 rounded-full shadow-lg">
            <MapPin
              size={22}
              className="text-[#315c43] dark:text-emerald-400"
            />
          </div>
        </div>

        {/* 404 */}
        <p className="text-sm font-semibold tracking-[0.3em] uppercase text-[#9b8052] dark:text-amber-400">
          Lost your way?
        </p>

        <h1 className="text-7xl sm:text-8xl font-serif font-bold text-[#244b38] dark:text-white mt-4">
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-serif text-slate-800 dark:text-slate-100 mt-4">
          This destination doesn't exist.
        </h2>

        <p className="max-w-md mx-auto text-slate-500 dark:text-slate-400 mt-4 leading-7">
          Looks like you've taken a wrong turn.
          Let's get you back to your travel memories
          and discover somewhere beautiful.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 mt-8 px-7 py-4 rounded-xl bg-[#244b38] hover:bg-[#173d2c] text-white font-semibold transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-green-900/10"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <p className="text-xs tracking-widest uppercase text-slate-400 dark:text-slate-500 mt-12">
          Travel Journal · Every journey has a story
        </p>
      </div>
    </div>
  );
}

export default NotFound;
