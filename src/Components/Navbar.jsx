import React, { useContext } from "react";
import SearchBar from "./SearchBar";
import { Link } from "react-router-dom";
import { ThemeContext } from "../Store/ThemeProvider";

import {
  ShoppingBag,
  ShoppingCart,
  Heart,
  UserRound,
  Sun,
  Moon,
} from "lucide-react";

const Navbar = ({ hideSearchBar = false }) => {
  const { theme, setTheme } = useContext(ThemeContext);

  const isDark = theme === "dark";

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b shadow-sm
      transition-colors duration-300 ${
        isDark
          ? "bg-slate-950 border-slate-800 text-white"
          : "bg-white border-gray-200 text-slate-800"
      }`}
    >
      <div
        className="max-w-7xl mx-auto flex flex-wrap
        items-center justify-between gap-4 px-4
        md:px-8 py-4"
      >
        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-2 group"
        >
          <div
            className="bg-indigo-600 p-2 rounded-xl
            group-hover:rotate-6 transition-transform
            duration-300"
          >
            <ShoppingBag
              size={25}
              className="text-white"
            />
          </div>

          <h1
            className="text-2xl md:text-3xl font-extrabold
            tracking-tight"
          >
            Shop
            <span className="text-indigo-500">
              sy
            </span>
          </h1>
        </Link>

        {/* Search Bar */}

        {!hideSearchBar && (
          <div
            className="order-3 w-full md:order-0
            md:flex-1 md:min-w-0 md:max-w-xl"
          >
            <SearchBar />
          </div>
        )}

        {/* Navigation */}

        <nav className="flex items-center gap-3 md:gap-6">

          {/* Theme Toggle */}

          <button
            type="button"
            onClick={() =>
              setTheme(isDark ? "light" : "dark")
            }
            aria-label={
              isDark
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className={`p-2 rounded-full cursor-pointer
            transition-all duration-300 hover:scale-110 ${
              isDark
                ? "bg-slate-800 text-yellow-400"
                : "bg-gray-100 text-slate-700"
            }`}
          >
            {isDark ? (
              <Sun size={21} />
            ) : (
              <Moon size={21} />
            )}
          </button>

          {/* Wishlist */}

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="flex flex-col items-center gap-1
            hover:text-rose-500 transition-colors
            duration-300 group"
          >
            <Heart
              size={23}
              className="group-hover:scale-110
              transition-transform"
            />

            <span className="hidden lg:block text-xs font-medium">
              Wishlist
            </span>
          </Link>

          {/* Cart */}

          <Link
            to="/cart"
            aria-label="Cart"
            className="flex flex-col items-center gap-1
            hover:text-indigo-500 transition-colors
            duration-300 group"
          >
            <ShoppingCart
              size={23}
              className="group-hover:scale-110
              transition-transform"
            />

            <span className="hidden lg:block text-xs font-medium">
              Cart
            </span>
          </Link>

          {/* Login Signup */}

          <Link
            to="/signup"
            aria-label="Login or Signup"
            className="flex items-center gap-2
            bg-indigo-600 hover:bg-indigo-700
            text-white px-3 md:px-5 py-2.5
            rounded-xl font-semibold text-sm
            transition-all duration-300
            hover:shadow-lg hover:shadow-indigo-500/20
            active:scale-95"
          >
            <UserRound size={19} />

            <span className="hidden sm:block">
              Login / Signup
            </span>
          </Link>

        </nav>
      </div>
    </header>
  );
};

export default Navbar;