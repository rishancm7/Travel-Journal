import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";

import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Star,
  X,
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Pencil,
  Camera,
  ArrowUpRight
} from "lucide-react";

function TripDetails() {
  const { id } = useParams();

  const trips = useSelector((state) => state.trips);
  const trip = trips.find((item) => item.id === id);

  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [coverImageError, setCoverImageError] = useState(false);
  const [galleryErrors, setGalleryErrors] = useState({});

  const galleryImages = trip?.gallery || [];

  // Keyboard controls for lightbox
  useEffect(() => {
    function handleKeyDown(event) {
      if (selectedImageIndex === null || galleryImages.length === 0) {
        return;
      }

      if (event.key === "Escape") {
        setSelectedImageIndex(null);
      }

      if (event.key === "ArrowLeft") {
        setSelectedImageIndex((current) =>
          current === 0 ? galleryImages.length - 1 : current - 1
        );
      }

      if (event.key === "ArrowRight") {
        setSelectedImageIndex((current) =>
          current === galleryImages.length - 1 ? 0 : current + 1
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImageIndex, galleryImages.length]);

  // Previous image
  function showPreviousImage() {
    setSelectedImageIndex((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1
    );
  }

  // Next image
  function showNextImage() {
    setSelectedImageIndex((current) =>
      current === galleryImages.length - 1 ? 0 : current + 1
    );
  }

  // Gallery image error handler
  function handleGalleryError(index) {
    setGalleryErrors((previousErrors) => ({
      ...previousErrors,
      [index]: true
    }));
  }

  // Trip not found
  if (!trip) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-5 text-center">
        <div className="w-20 h-20 rounded-full bg-[#eaf1e9] dark:bg-slate-800 flex items-center justify-center text-[#315c43] dark:text-emerald-400 mb-6">
          <MapPin size={34} />
        </div>

        <h1 className="text-3xl font-serif text-slate-900 dark:text-white">
          Journey not found
        </h1>

        <p className="text-slate-500 dark:text-slate-400 mt-3">
          This travel memory may have been removed.
        </p>

        <Link
          to="/"
          className="mt-7 bg-[#244b38] text-white px-6 py-3 rounded-full hover:bg-[#173d2c] transition"
        >
          Back to My Journeys
        </Link>
      </div>
    );
  }

  return (
    <main className="bg-[#f8f7f2] dark:bg-slate-950 min-h-screen pb-20">

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8">

        {/* Back Navigation */}
        <div className="flex items-center justify-between mb-7">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-[#315c43] dark:hover:text-emerald-400 transition"
          >
            <ArrowLeft size={18} />
            Back to My Journeys
          </Link>

          <Link
            to={`/edit/${trip.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#e5e0d5] dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#eeece4] dark:hover:bg-slate-800 transition"
          >
            <Pencil size={15} />
            Edit Trip
          </Link>
        </div>

        {/* Hero Image */}
        <section className="relative h-[350px] sm:h-[450px] lg:h-[540px] rounded-[2rem] overflow-hidden bg-[#e9e5da] dark:bg-slate-800">

          {coverImageError || !trip.coverImage ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
              <ImageOff size={45} />
              <p className="mt-3">Image unavailable</p>
            </div>
          ) : (
            <img
              src={trip.coverImage}
              alt={trip.title}
              onError={() => setCoverImageError(true)}
              className="w-full h-full object-cover"
            />
          )}

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 pointer-events-none" />

          {/* Category */}
          <span className="absolute top-6 left-6 bg-white/90 backdrop-blur-md text-[#315c43] px-5 py-2.5 rounded-full text-xs font-bold tracking-wide uppercase">
            {trip.category}
          </span>

          {/* Hero Content */}
          <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-12 text-white">

            <p className="flex items-center gap-2 text-sm sm:text-base text-white/80 mb-4">
              <MapPin size={18} />
              {trip.place}, {trip.country}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif leading-tight max-w-4xl">
              {trip.title}
            </h1>

            <div className="flex flex-wrap items-center gap-5 mt-6 text-sm text-white/80">

              <span className="flex items-center gap-2">
                <CalendarDays size={17} />
                {trip.startDate} — {trip.endDate}
              </span>

              <span className="flex items-center gap-2">
                <Star size={17} fill="currentColor" className="text-amber-400" />
                {trip.rating}/5
              </span>

            </div>
          </div>
        </section>

        {/* Trip Information */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16 mt-14">

          {/* Travel Story */}
          <div className="lg:col-span-2">

            <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#9b8052] dark:text-amber-400">
              The Experience
            </p>

            <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 dark:text-white mt-4">
              My Travel Story
            </h2>

            <div className="w-16 h-1 bg-[#315c43] dark:bg-emerald-500 rounded-full mt-5 mb-8" />

            <p className="text-base sm:text-lg leading-9 text-slate-600 dark:text-slate-300 whitespace-pre-line">
              {trip.story || "No travel story has been added yet."}
            </p>

          </div>

          {/* Trip Summary Card */}
          <aside>

            <div className="bg-white dark:bg-slate-900 border border-[#e9e5da] dark:border-slate-800 rounded-[1.5rem] p-7">

              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#9b8052] dark:text-amber-400">
                Journey Summary
              </p>

              <h3 className="text-2xl font-serif text-slate-900 dark:text-white mt-3">
                The Details
              </h3>

              <div className="space-y-6 mt-8">

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#eaf1e9] dark:bg-slate-800 flex items-center justify-center text-[#315c43] dark:text-emerald-400 shrink-0">
                    <MapPin size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">
                      Destination
                    </p>
                    <p className="font-semibold text-slate-800 dark:text-white mt-1">
                      {trip.place}, {trip.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#eaf1e9] dark:bg-slate-800 flex items-center justify-center text-[#315c43] dark:text-emerald-400 shrink-0">
                    <CalendarDays size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">
                      Travel Dates
                    </p>
                    <p className="font-semibold text-slate-800 dark:text-white mt-1">
                      {trip.startDate}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      to {trip.endDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#eaf1e9] dark:bg-slate-800 flex items-center justify-center text-[#315c43] dark:text-emerald-400 shrink-0">
                    <Star size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">
                      Experience Rating
                    </p>

                    <div className="flex items-center gap-1 mt-2 text-amber-500">
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star
                          key={index}
                          size={16}
                          fill={index < trip.rating ? "currentColor" : "none"}
                        />
                      ))}

                      <span className="text-sm text-slate-500 dark:text-slate-400 ml-2">
                        {trip.rating}/5
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </aside>

        </section>

        {/* Photo Gallery */}
        <section className="mt-20">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">

            <div>
              <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#9b8052] dark:text-amber-400">
                Captured Moments
              </p>

              <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 dark:text-white mt-3">
                Travel Gallery
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Every photograph tells a story.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <Camera size={17} />
              {galleryImages.length} Photos
            </div>

          </div>

          {galleryImages.length === 0 ? (

            <div className="bg-white dark:bg-slate-900 border border-dashed border-[#d9d4c8] dark:border-slate-700 rounded-[1.5rem] py-16 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#f0eee6] dark:bg-slate-800 flex items-center justify-center text-slate-400">
                <ImageOff size={28} />
              </div>

              <h3 className="font-serif text-xl text-slate-800 dark:text-white mt-5">
                No photos yet
              </h3>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Add some photographs to preserve your memories.
              </p>

              <Link
                to={`/edit/${trip.id}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#315c43] dark:text-emerald-400 hover:underline"
              >
                Add Photos
                <ArrowUpRight size={16} />
              </Link>
            </div>

          ) : (

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">

              {galleryImages.map((image, index) => (

                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  aria-label={`View gallery photo ${index + 1}`}
                  className="group relative h-40 sm:h-60 lg:h-72 rounded-2xl overflow-hidden bg-[#e9e5da] dark:bg-slate-800 text-left"
                >

                  {galleryErrors[index] || !image ? (

                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                      <ImageOff size={30} />
                      <span className="text-xs mt-2">Image unavailable</span>
                    </div>

                  ) : (

                    <img
                      src={image}
                      alt={`${trip.title} gallery photo ${index + 1}`}
                      onError={() => handleGalleryError(index)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                  )}

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition duration-300 pointer-events-none" />

                  <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#244b38] flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <ArrowUpRight size={19} />
                  </div>

                </button>

              ))}

            </div>

          )}

        </section>

        {/* Bottom Navigation */}
        <div className="mt-20 pt-8 border-t border-[#e5e0d5] dark:border-slate-800 flex justify-between items-center">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#315c43] dark:hover:text-emerald-400 transition"
          >
            <ArrowLeft size={17} />
            All Journeys
          </Link>

          <Link
            to={`/edit/${trip.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#315c43] dark:text-emerald-400 hover:underline"
          >
            Edit This Memory
            <ArrowUpRight size={16} />
          </Link>

        </div>

      </div>

      {/* Lightbox */}
      {selectedImageIndex !== null && (

        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImageIndex(null)}
        >

          {/* Close */}
          <button
            onClick={() => setSelectedImageIndex(null)}
            aria-label="Close gallery"
            className="absolute top-6 right-6 text-white hover:text-emerald-400 transition"
          >
            <X size={30} />
          </button>

          {/* Previous */}
          <button
            onClick={(event) => {
              event.stopPropagation();
              showPreviousImage();
            }}
            aria-label="Previous image"
            className="absolute left-3 md:left-8 text-white hover:text-emerald-400 transition"
          >
            <ChevronLeft size={40} />
          </button>

          {/* Selected Image */}
          {galleryErrors[selectedImageIndex] ||
          !galleryImages[selectedImageIndex] ? (

            <div
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-2xl h-80 flex flex-col items-center justify-center text-slate-300"
            >
              <ImageOff size={48} />
              <p className="mt-3">Image unavailable</p>
            </div>

          ) : (

            <img
              src={galleryImages[selectedImageIndex]}
              alt={`Gallery photo ${selectedImageIndex + 1}`}
              onError={() => handleGalleryError(selectedImageIndex)}
              onClick={(event) => event.stopPropagation()}
              className="max-w-full max-h-[80vh] object-contain rounded-xl"
            />

          )}

          {/* Next */}
          <button
            onClick={(event) => {
              event.stopPropagation();
              showNextImage();
            }}
            aria-label="Next image"
            className="absolute right-3 md:right-8 text-white hover:text-emerald-400 transition"
          >
            <ChevronRight size={40} />
          </button>

          {/* Counter */}
          <p className="absolute bottom-6 text-white text-sm tracking-widest">
            {selectedImageIndex + 1} / {galleryImages.length}
          </p>

        </div>

      )}

    </main>
  );
}

export default TripDetails;