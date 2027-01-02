import React, { useEffect } from "react";
import { NavLink, Link } from "react-router";
import { HiOutlineXMark } from "react-icons/hi2";
import Logo from "../Logo/Logo";

const MobileNav = ({ isOpen, onClose }) => {
  // Lock background page scroll while open, restore on close/unmount
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <aside
      className={`lg:hidden fixed inset-0 z-50 w-full h-dvh overflow-y-auto overscroll-contain bg-primary-content border-r border-neutral-200/80 shadow-2xl flex flex-col justify-between p-6 transition-all duration-300 ${
        isOpen
          ? "opacity-100 translate-x-0 pointer-events-auto"
          : "opacity-0 -translate-x-full pointer-events-none"
      }`}
    >
      {/* Top Section: Brand + Cross Icon */}
      <div>
        <div className="flex items-center justify-between pb-5 border-b border-neutral-300/60">
          <Link
            to="/"
            onClick={onClose}
            className="h-9 max-w-[140px] flex items-center overflow-hidden"
          >
            <Logo />
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 rounded-lg bg-neutral-200/60 text-neutral-600 hover:bg-neutral-300/70 cursor-pointer transition-colors"
          >
            <HiOutlineXMark className="w-5 h-5" />
          </button>
        </div>

        {/* Section Label */}
        <p className="mt-6 mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
          Sections
        </p>

        {/* Navigation Links */}
        <nav className="flex flex-col space-y-1.5 text-sm capitalize">
          <NavLink
            to="/"
            onClick={onClose}
            className={({ isActive }) =>
              `px-3.5 py-2.5 rounded-xl transition-colors ${
                isActive
                  ? "bg-pink-500/10 text-pink-500 font-bold"
                  : "text-neutral-700/80 font-medium hover:bg-neutral-200/50"
              }`
            }
          >
            home
          </NavLink>

          <NavLink
            to="/all-news"
            onClick={onClose}
            className={({ isActive }) =>
              `px-3.5 py-2.5 rounded-xl transition-colors ${
                isActive
                  ? "bg-pink-500/10 text-pink-500 font-bold"
                  : "text-neutral-700/80 font-medium hover:bg-neutral-200/50"
              }`
            }
          >
            all news
          </NavLink>

          <NavLink
            to="/tech&sci"
            onClick={onClose}
            className={({ isActive }) =>
              `px-3.5 py-2.5 rounded-xl transition-colors ${
                isActive
                  ? "bg-pink-500/10 text-pink-500 font-bold"
                  : "text-neutral-700/80 font-medium hover:bg-neutral-200/50"
              }`
            }
          >
            tech & sci
          </NavLink>

          <NavLink
            to="/well-being"
            onClick={onClose}
            className={({ isActive }) =>
              `px-3.5 py-2.5 rounded-xl transition-colors ${
                isActive
                  ? "bg-pink-500/10 text-pink-500 font-bold"
                  : "text-neutral-700/80 font-medium hover:bg-neutral-200/50"
              }`
            }
          >
            well-being
          </NavLink>

          <NavLink
            to="/sports"
            onClick={onClose}
            className={({ isActive }) =>
              `px-3.5 py-2.5 rounded-xl transition-colors ${
                isActive
                  ? "bg-pink-500/10 text-pink-500 font-bold"
                  : "text-neutral-700/80 font-medium hover:bg-neutral-200/50"
              }`
            }
          >
            sports
          </NavLink>

          <NavLink
            to="/auth/dashboard"
            onClick={onClose}
            className={({ isActive }) =>
              `px-3.5 py-2.5 rounded-xl transition-colors ${
                isActive
                  ? "bg-pink-500/10 text-pink-500 font-bold"
                  : "text-neutral-700/80 font-medium hover:bg-neutral-200/50"
              }`
            }
          >
            dashboard
          </NavLink>

          <NavLink
            to="/contact"
            onClick={onClose}
            className={({ isActive }) =>
              `px-3.5 py-2.5 rounded-xl transition-colors ${
                isActive
                  ? "bg-pink-500/10 text-pink-500 font-bold"
                  : "text-neutral-700/80 font-medium hover:bg-neutral-200/50"
              }`
            }
          >
            contact
          </NavLink>
        </nav>
      </div>

      {/* Bottom Card / Branding Area */}
      <div className="mt-6 pt-4 border-t border-neutral-300/60">
        <div className="p-3.5 rounded-xl bg-white/60 border border-neutral-200/70 text-xs text-neutral-500">
          Stay updated with the latest headlines across tech, sports &amp; well-being.
        </div>
      </div>
    </aside>
  );
};

export default MobileNav;
