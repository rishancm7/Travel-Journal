
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Trash2,
  Search,
  X,
  Grid3X3,
  List,
  MapPin,
  Globe2,
  Compass,
  ArrowUpRight,
  Sparkles
} from "lucide-react";

import { useToast } from "../context/ToastContext";
import TripCard from "../components/TripCard";
import Timeline from "../components/Timeline";
import DeleteModal from "../components/DeleteModal";
import { deleteTrip } from "../redux/tripSlice";

function Home() {
  const trips = useSelector((state) => state.trips);
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const [selectedTrip, setSelectedTrip] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");

  const categories = [
    "All",
    "Beach",
    "Mountains",
    "City",
    "Heritage",
    "Adventure"
  ];

  const featuredTrip = trips[0];

  const filteredTrips = trips.filter((trip) => {
    const matchesSearch =
      trip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.place.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.country.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      trip.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  function handleDelete() {
    if (selectedTrip) {
      dispatch(deleteTrip(selectedTrip.id));
      showToast("Trip deleted successfully!");
      setSelectedTrip(null);
    }
  }

  function clearFilters() {
    setSearchTerm("");
    setSelectedCategory("All");
  }

  return (
    <main className="min-h-screen bg-[#f8f7f2] dark:bg-slate-950 text-slate-900 dark:text-white">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-[2rem] min-h-[420px] md:min-h-[500px] bg-[#173d32] mb-14">

          {featuredTrip?.coverImage && (
            <img
              src={featuredTrip.coverImage}
              alt={featuredTrip.title}
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

          <div className="relative z-10 flex flex-col justify-center min-h-[420px] md:min-h-[500px] p-8 sm:p-12 md:p-16 max-w-3xl">

            <div className="flex items-center gap-2 text-amber-300 text-sm font-semibold tracking-[0.2em] uppercase mb-6">
              <Sparkles size={16} />
              Your personal travel journal
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-medium text-white leading-tight">
              Collect moments.
              <br />
              <span className="italic text-amber-200">
                Not things.
              </span>
            </h1>

            <p className="text-white/80 text-base md:text-lg mt-6 max-w-xl leading-8">
              Every destination has a story. Keep your favourite journeys,
              unforgettable experiences and beautiful memories together.
            </p>

            {featuredTrip && (
              <div className="mt-8">
                <p className="text-white/60 text-xs uppercase tracking-widest mb-2">
                  Featured destination
                </p>

                <div className="flex items-center gap-2 text-white font-medium">
                  <MapPin size={18} className="text-amber-300" />
                  {featuredTrip.place}, {featuredTrip.country}
                </div>
              </div>
            )}
          </div>

          <div className="absolute bottom-8 right-8 hidden md:flex items-center gap-2 text-white/70 text-sm">
            <Compass size={18} />
            Explore your world
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">

          <div>
            <p className="text-[#9b8052] dark:text-amber-400 text-xs font-bold tracking-[0.2em] uppercase mb-3">
              Your journey so far
            </p>

            <h2 className="text-3xl md:text-4xl font-serif">
              Memories that last.
            </h2>

            <p className="text-slate-500 dark:text-slate-400 mt-3">
              A little collection of places you've explored.
            </p>
          </div>

          <span className="text-sm text-slate-500 dark:text-slate-400">
            YOUR TRAVEL COLLECTION
          </span>
        </section>

        {/* STATISTICS */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">

          <div className="bg-white dark:bg-slate-900 border border-[#e9e5da] dark:border-slate-800 rounded-2xl p-6 flex items-center gap-5">
            <div className="w-12 h-12 rounded-full bg-[#eaf1e9] dark:bg-emerald-950 flex items-center justify-center text-[#315c43] dark:text-emerald-300">
              <Compass size={23} />
            </div>

            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Total Adventures
              </p>
              <h3 className="text-3xl font-serif mt-1">
                {trips.length}
              </h3>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-[#e9e5da] dark:border-slate-800 rounded-2xl p-6 flex items-center gap-5">
            <div className="w-12 h-12 rounded-full bg-[#f5efe2] dark:bg-amber-950 flex items-center justify-center text-[#98743c] dark:text-amber-300">
              <Globe2 size={23} />
            </div>

            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Countries Visited
              </p>
              <h3 className="text-3xl font-serif mt-1">
                {new Set(trips.map((trip) => trip.country)).size}
              </h3>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-[#e9e5da] dark:border-slate-800 rounded-2xl p-6 flex items-center gap-5">
            <div className="w-12 h-12 rounded-full bg-[#f1eaf0] dark:bg-purple-950 flex items-center justify-center text-[#805a79] dark:text-purple-300">
              <MapPin size={23} />
            </div>

            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Travel Categories
              </p>
              <h3 className="text-3xl font-serif mt-1">
                {new Set(trips.map((trip) => trip.category)).size}
              </h3>
            </div>
          </div>

        </section>

        {/* ADVENTURES HEADING */}
        <section className="mb-8">
          <p className="text-[#9b8052] dark:text-amber-400 text-xs font-bold tracking-[0.2em] uppercase mb-3">
            The travel archive
          </p>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif">
                My Adventures
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">
                Every picture holds a thousand memories.
              </p>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              {filteredTrips.length} journeys found
            </p>
          </div>
        </section>

        {/* SEARCH AND FILTER */}
        <section className="bg-white dark:bg-slate-900 border border-[#e9e5da] dark:border-slate-800 rounded-2xl p-4 sm:p-5 mb-8">

          <div className="flex flex-col lg:flex-row gap-4">

            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search destinations, countries or trips..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-[#f8f7f2] dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#426b50]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition ${
                    selectedCategory === category
                      ? "bg-[#244b38] text-white"
                      : "bg-[#f8f7f2] dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-[#e9eee7] dark:hover:bg-slate-700"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {(searchTerm || selectedCategory !== "All") && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 text-sm text-[#426b50] dark:text-emerald-400 font-semibold mt-4 hover:underline"
            >
              <X size={16} />
              Clear filters
            </button>
          )}
        </section>

        {/* VIEW CONTROLS */}
        <div className="flex items-center justify-between mb-6">

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing {filteredTrips.length} of {trips.length} trips
          </p>

          <div className="flex gap-1 bg-[#eae8df] dark:bg-slate-800 p-1 rounded-xl">

            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition ${
                viewMode === "grid"
                  ? "bg-white dark:bg-slate-700 text-[#315c43] dark:text-emerald-300 shadow-sm"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <Grid3X3 size={17} />
              Grid
            </button>

            <button
              onClick={() => setViewMode("timeline")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition ${
                viewMode === "timeline"
                  ? "bg-white dark:bg-slate-700 text-[#315c43] dark:text-emerald-300 shadow-sm"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <List size={17} />
              Timeline
            </button>

          </div>
        </div>

        {/* TRIP RESULTS */}
        {trips.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-[#e9e5da] dark:border-slate-800">
            <Compass size={40} className="mx-auto text-[#9b8052] mb-4" />
            <h3 className="text-xl font-serif mb-2">
              Your journey begins here
            </h3>
            <p className="text-slate-500 dark:text-slate-400">
              Start adding your travel memories!
            </p>
          </div>
        ) : filteredTrips.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-[#e9e5da] dark:border-slate-800">
            <Search size={35} className="mx-auto text-slate-400 mb-4" />

            <h3 className="text-xl font-serif mb-2">
              No matching journeys
            </h3>

            <p className="text-slate-500 dark:text-slate-400 mb-5">
              Try a different destination or category.
            </p>

            <button
              onClick={clearFilters}
              className="text-[#315c43] dark:text-emerald-400 font-semibold hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {filteredTrips.map((trip) => (
              <div key={trip.id} className="relative group">

                <TripCard trip={trip} />

                <button
                  onClick={() => setSelectedTrip(trip)}
                  aria-label={`Delete ${trip.title}`}
                  className="absolute top-4 right-4 z-10 bg-white/95 text-red-600 p-2.5 rounded-full shadow-md opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition hover:bg-red-50"
                >
                  <Trash2 size={17} />
                </button>

              </div>
            ))}

          </div>
        ) : (
          <Timeline trips={filteredTrips} />
        )}

        {/* FOOTER */}
        <footer className="mt-20 pt-8 border-t border-[#e4e0d5] dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500 dark:text-slate-400">

          <p className="font-serif italic text-base">
            The world is a book. Keep turning the pages.
          </p>

          <div className="flex items-center gap-2">
            Made for your memories
            <ArrowUpRight size={15} />
          </div>

        </footer>

      </div>

      {/* DELETE MODAL */}
      <DeleteModal
        isOpen={Boolean(selectedTrip)}
        tripTitle={selectedTrip?.title}
        onClose={() => setSelectedTrip(null)}
        onConfirm={handleDelete}
      />

    </main>
  );
}

export default Home;
