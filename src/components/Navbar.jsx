
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Compass,
  Plus,
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { darkMode, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  function closeMenu() {
    setMenuOpen(false);
  }

  const isHome = location.pathname === "/";
  const isAddPage = location.pathname === "/add";

  return (
    <nav className="sticky top-0 z-40 bg-[#f8f7f2]/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-[#e9e5da] dark:border-slate-800">

      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className="h-20 flex items-center justify-between">

          {/* LOGO */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 group"
          >
            <div className="w-11 h-11 flex items-center justify-center rounded-full bg-[#244b38] text-white group-hover:rotate-12 transition-transform duration-300">
              <Compass size={25} />
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-serif font-semibold text-slate-900 dark:text-white leading-none">
                Travel Journal
              </h1>

              <p className="text-[9px] tracking-[0.25em] uppercase text-[#9b8052] dark:text-amber-400 mt-1.5">
                Collect your memories
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden md:flex items-center gap-8">

            <Link
              to="/"
              className={`text-sm font-medium transition ${
                isHome
                  ? "text-[#315c43] dark:text-emerald-400"
                  : "text-slate-500 dark:text-slate-300 hover:text-[#315c43] dark:hover:text-emerald-400"
              }`}
            >
              My Journeys
            </Link>

            <Link
              to="/add"
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition ${
                isAddPage
                  ? "bg-[#173d2c] text-white"
                  : "bg-[#244b38] hover:bg-[#173d2c] text-white"
              }`}
            >
              <Plus size={17} />
              Add New Trip
              <ArrowUpRight size={15} />
            </Link>

            {/* THEME TOGGLE */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-11 h-11 rounded-full flex items-center justify-center border border-[#e5e0d5] dark:border-slate-700 text-slate-600 dark:text-amber-300 hover:bg-[#eeece4] dark:hover:bg-slate-800 transition"
            >
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>

          </div>

          {/* MOBILE CONTROLS */}
          <div className="flex md:hidden items-center gap-2">

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-10 h-10 rounded-full flex items-center justify-center border border-[#e5e0d5] dark:border-slate-700 text-slate-600 dark:text-amber-300"
            >
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="w-10 h-10 rounded-full flex items-center justify-center border border-[#e5e0d5] dark:border-slate-700 text-slate-700 dark:text-white"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>

          </div>

        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#e9e5da] dark:border-slate-800 py-5 flex flex-col gap-3">

            <Link
              to="/"
              onClick={closeMenu}
              className={`px-4 py-3 rounded-xl text-sm font-medium ${
                isHome
                  ? "bg-[#eaf1e9] dark:bg-emerald-950 text-[#315c43] dark:text-emerald-300"
                  : "text-slate-600 dark:text-slate-300 hover:bg-[#eeece4] dark:hover:bg-slate-800"
              }`}
            >
              My Journeys
            </Link>

            <Link
              to="/add"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 bg-[#244b38] hover:bg-[#173d2c] text-white px-4 py-3 rounded-xl text-sm font-semibold transition"
            >
              <Plus size={18} />
              Add New Trip
              <ArrowUpRight size={16} />
            </Link>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
