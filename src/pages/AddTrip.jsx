
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Image,
  Camera,
  Star,
  BookOpen,
  Plus,
  Save,
  ImagePlus
} from "lucide-react";

import { addTrip } from "../redux/tripSlice";
import { useToast } from "../context/ToastContext";

function AddTrip() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    place: "",
    country: "",
    startDate: "",
    endDate: "",
    category: "",
    coverImage: "",
    gallery: "",
    rating: "5",
    story: ""
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: ""
    }));
  }

  function isValidImageURL(url) {
    try {
      const parsedURL = new URL(url);
      return (
        parsedURL.protocol === "https:" ||
        parsedURL.protocol === "http:"
      );
    } catch {
      return false;
    }
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Trip title is required";
    }

    if (!formData.place.trim()) {
      newErrors.place = "Place is required";
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    if (!formData.startDate) {
      newErrors.startDate = "Start date is required";
    }

    if (!formData.endDate) {
      newErrors.endDate = "End date is required";
    }

    if (
      formData.startDate &&
      formData.endDate &&
      formData.endDate < formData.startDate
    ) {
      newErrors.endDate = "End date cannot be before start date";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category";
    }

    if (!formData.coverImage.trim()) {
      newErrors.coverImage = "Cover image URL is required";
    } else if (!isValidImageURL(formData.coverImage.trim())) {
      newErrors.coverImage = "Enter a valid HTTP or HTTPS URL";
    }

    const rating = Number(formData.rating);

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      newErrors.rating = "Rating must be between 1 and 5";
    }

    if (!formData.story.trim()) {
      newErrors.story = "Travel story is required";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const newTrip = {
      id: Date.now().toString(),
      title: formData.title.trim(),
      place: formData.place.trim(),
      country: formData.country.trim(),
      startDate: formData.startDate,
      endDate: formData.endDate,
      category: formData.category,
      coverImage: formData.coverImage.trim(),
      gallery: formData.gallery
        .split(",")
        .map((image) => image.trim())
        .filter(Boolean),
      rating: Number(formData.rating),
      story: formData.story.trim()
    };

    dispatch(addTrip(newTrip));
    showToast("Trip added successfully!");
    navigate("/");
  }

  const inputStyle =
    "w-full px-4 py-3.5 rounded-xl border border-[#e5e0d5] dark:border-slate-700 bg-[#fcfbf8] dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:border-[#315c43] dark:focus:border-emerald-500 focus:ring-2 focus:ring-[#315c43]/10 transition";

  const labelStyle =
    "block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2";

  function SectionHeading({ number, icon: Icon, title, description }) {
    return (
      <div className="flex items-start gap-4 mb-7">
        <div className="w-11 h-11 rounded-full bg-[#eaf1e9] dark:bg-slate-800 flex items-center justify-center text-[#315c43] dark:text-emerald-400 shrink-0">
          <Icon size={20} />
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#9b8052] dark:text-amber-400 font-bold">
            Step {number}
          </p>
          <h2 className="text-xl font-serif text-slate-900 dark:text-white mt-1">
            {title}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {description}
          </p>
        </div>
      </div>
    );
  }

  function FieldError({ message }) {
    if (!message) return null;

    return (
      <p className="text-red-500 text-xs mt-2">{message}</p>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f7f2] dark:bg-slate-950 pb-20">

      <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-10">

        {/* Back Navigation */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-[#315c43] dark:hover:text-emerald-400 transition mb-8"
        >
          <ArrowLeft size={18} />
          Back to My Journeys
        </Link>

        {/* Page Heading */}
        <div className="mb-10">
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#9b8052] dark:text-amber-400">
            Preserve Your Memories
          </p>

          <h1 className="text-4xl sm:text-5xl font-serif text-slate-900 dark:text-white mt-3">
            Add a New Journey
          </h1>

          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-xl leading-7">
            Every journey has a story. Save your destinations,
            photographs and unforgettable experiences in one place.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white dark:bg-slate-900 rounded-[1.75rem] border border-[#e9e5da] dark:border-slate-800 p-6 sm:p-9 space-y-12"
        >

          {/* Section 1: Basic Details */}
          <section>
            <SectionHeading
              number="01"
              icon={MapPin}
              title="Journey Details"
              description="Tell us where your adventure took place."
            />

            <div className="space-y-5">

              <div>
                <label className={labelStyle}>Trip Title *</label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Example: My Goa Adventure"
                  className={inputStyle}
                />
                <FieldError message={errors.title} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelStyle}>Destination *</label>
                  <input
                    name="place"
                    value={formData.place}
                    onChange={handleChange}
                    placeholder="Example: Goa"
                    className={inputStyle}
                  />
                  <FieldError message={errors.place} />
                </div>

                <div>
                  <label className={labelStyle}>Country *</label>
                  <input
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="Example: India"
                    className={inputStyle}
                  />
                  <FieldError message={errors.country} />
                </div>
              </div>

              <div>
                <label className={labelStyle}>Travel Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">Choose your journey type</option>
                  <option value="Beach">Beach</option>
                  <option value="Mountains">Mountains</option>
                  <option value="City">City</option>
                  <option value="Heritage">Heritage</option>
                  <option value="Adventure">Adventure</option>
                </select>
                <FieldError message={errors.category} />
              </div>
            </div>
          </section>

          <div className="border-t border-[#eeeae0] dark:border-slate-800" />

          {/* Section 2: Dates */}
          <section>
            <SectionHeading
              number="02"
              icon={CalendarDays}
              title="Travel Dates"
              description="When did your journey begin and end?"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelStyle}>Start Date *</label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className={inputStyle}
                />
                <FieldError message={errors.startDate} />
              </div>

              <div>
                <label className={labelStyle}>End Date *</label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  min={formData.startDate || undefined}
                  onChange={handleChange}
                  className={inputStyle}
                />
                <FieldError message={errors.endDate} />
              </div>
            </div>
          </section>

          <div className="border-t border-[#eeeae0] dark:border-slate-800" />

          {/* Section 3: Photos */}
          <section>
            <SectionHeading
              number="03"
              icon={Camera}
              title="Travel Photographs"
              description="Add images that bring your memories to life."
            />

            <div className="space-y-5">

              <div>
                <label className={labelStyle}>Cover Image URL *</label>
                <div className="relative">
                  <ImagePlus
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    name="coverImage"
                    value={formData.coverImage}
                    onChange={handleChange}
                    placeholder="https://example.com/cover.jpg"
                    className={`${inputStyle} pl-11`}
                  />
                </div>
                <FieldError message={errors.coverImage} />
                <p className="text-xs text-slate-400 mt-2">
                  Paste a direct HTTP or HTTPS image URL.
                </p>
              </div>

              <div>
                <label className={labelStyle}>Gallery Image URLs</label>
                <textarea
                  name="gallery"
                  value={formData.gallery}
                  onChange={handleChange}
                  placeholder="Paste image URLs separated by commas"
                  rows={4}
                  className={`${inputStyle} resize-y`}
                />
                <p className="text-xs text-slate-400 mt-2">
                  Separate multiple image URLs using commas.
                </p>
              </div>
            </div>
          </section>

          <div className="border-t border-[#eeeae0] dark:border-slate-800" />

          {/* Section 4: Story */}
          <section>
            <SectionHeading
              number="04"
              icon={BookOpen}
              title="Your Travel Story"
              description="Describe the moments you want to remember."
            />

            <div>
              <label className={labelStyle}>Your Experience *</label>
              <textarea
                name="story"
                value={formData.story}
                onChange={handleChange}
                placeholder="Write about the places you visited, people you met and memories you created..."
                rows={7}
                className={`${inputStyle} resize-y leading-7`}
              />
              <FieldError message={errors.story} />
            </div>
          </section>

          <div className="border-t border-[#eeeae0] dark:border-slate-800" />

          {/* Section 5: Rating */}
          <section>
            <SectionHeading
              number="05"
              icon={Star}
              title="Rate Your Experience"
              description="How much did you enjoy this journey?"
            />

            <div>
              <label className={labelStyle}>Your Rating *</label>

              <select
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                className={inputStyle}
              >
                <option value="1">1 Star — Poor</option>
                <option value="2">2 Stars — Fair</option>
                <option value="3">3 Stars — Good</option>
                <option value="4">4 Stars — Very Good</option>
                <option value="5">5 Stars — Excellent</option>
              </select>

              <FieldError message={errors.rating} />
            </div>
          </section>

          {/* Submit Buttons */}
          <div className="border-t border-[#eeeae0] dark:border-slate-800 pt-7 flex flex-col sm:flex-row gap-3">

            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#244b38] hover:bg-[#173d2c] text-white font-semibold py-4 rounded-xl transition duration-300"
            >
              <Save size={18} />
              Save My Journey
              <Plus size={17} />
            </button>

            <Link
              to="/"
              className="sm:w-36 flex items-center justify-center py-4 rounded-xl border border-[#e5e0d5] dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold hover:bg-[#f0eee6] dark:hover:bg-slate-800 transition"
            >
              Cancel
            </Link>

          </div>

        </form>

        <p className="text-center text-xs text-slate-400 mt-7">
          Your memories deserve a beautiful place.
        </p>

      </div>
    </main>
  );
}

export default AddTrip;
