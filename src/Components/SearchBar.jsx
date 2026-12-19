import React, {
  useState,
  useEffect,
  useRef,
  useContext,
} from "react";

import { Link } from "react-router-dom";
import { ThemeContext } from "../Store/ThemeProvider";

import {
  Search,
  X,
  LoaderCircle,
  Star,
  ArrowUpRight,
} from "lucide-react";

const SearchBar = () => {
  const { theme } = useContext(ThemeContext);

  const isDark = theme === "dark";

  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestion, setSearchSuggestion] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [error, setError] = useState("");

  const inputRef = useRef(null);

  // Fetch products with debounce

  useEffect(() => {
    const trimmedQuery = searchQuery.trim();

    if (!trimmedQuery) {
      setSearchSuggestion([]);
      setLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();

    setLoading(true);
    setError("");

    const timerId = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(
            trimmedQuery
          )}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setSearchSuggestion(data.products ?? []);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError("Unable to load products. Please try again.");
          setSearchSuggestion([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timerId);
      controller.abort();
    };
  }, [searchQuery]);

  // Clear search

  function clearSearch() {
    setSearchQuery("");
    setSearchSuggestion([]);
    setShowDropdown(false);
    setError("");
    inputRef.current?.focus();
  }

  return (
    <div
      className="relative w-full z-50"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setShowDropdown(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setShowDropdown(false);
          inputRef.current?.focus();
        }
      }}
    >
      {/* Search Input */}

      <div
        className={`flex items-center gap-3 px-4 h-12
        rounded-2xl border transition-all duration-300
        focus-within:border-indigo-500
        focus-within:ring-4
        focus-within:ring-indigo-500/10
        ${
          isDark
            ? "bg-slate-900 border-slate-700"
            : "bg-gray-100 border-gray-200 focus-within:bg-white"
        }`}
      >
        <Search
          size={21}
          className="text-gray-400 shrink-0"
        />

        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          placeholder="Search for products, brands and more..."
          aria-label="Search products"
          autoComplete="off"
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          onClick={() => setShowDropdown(true)}
          className={`w-full min-w-0 bg-transparent
          outline-none border-none text-sm
          placeholder:text-gray-400 ${
            isDark ? "text-white" : "text-slate-800"
          }`}
        />

        {/* Loading and Clear Button */}

        {loading ? (
          <LoaderCircle
            size={20}
            className="animate-spin text-indigo-500 shrink-0"
          />
        ) : searchQuery ? (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
            className={`p-1 rounded-full cursor-pointer
            transition-colors ${
              isDark
                ? "hover:bg-slate-700 text-gray-300"
                : "hover:bg-gray-200 text-gray-500"
            }`}
          >
            <X size={18} />
          </button>
        ) : null}
      </div>

      {/* Search Suggestions */}

      {showDropdown && searchQuery.trim() && (
        <div
          className={`absolute top-full left-0 w-full
          mt-2 rounded-2xl border shadow-2xl
          overflow-hidden z-50 ${
            isDark
              ? "bg-slate-900 border-slate-700"
              : "bg-white border-gray-100"
          }`}
        >
          {/* Dropdown Heading */}

          <div
            className={`px-4 py-3 border-b ${
              isDark
                ? "border-slate-700"
                : "border-gray-100"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Search Results
            </p>
          </div>

          {/* Loading State */}

          {loading ? (
            <div
              className="flex items-center justify-center
              gap-2 py-8 text-gray-400"
            >
              <LoaderCircle
                size={20}
                className="animate-spin text-indigo-500"
              />

              <p className="text-sm">
                Searching products...
              </p>
            </div>
          ) : error ? (
            <p className="text-center text-red-500 text-sm py-6">
              {error}
            </p>
          ) : searchSuggestion.length > 0 ? (
            <div className="max-h-80 overflow-y-auto p-2">
              {searchSuggestion.map((pObj) => (
                <Link
                  key={pObj.id}
                  to={`/products/${pObj.id}`}
                  onClick={() => {
                    setSearchQuery("");
                    setShowDropdown(false);
                  }}
                  className={`flex items-center gap-3
                  p-3 rounded-xl transition-all
                  duration-200 group ${
                    isDark
                      ? "hover:bg-slate-800"
                      : "hover:bg-indigo-50"
                  }`}
                >
                  {/* Product Image */}

                  <div
                    className="w-14 h-14 bg-gray-100
                    rounded-xl overflow-hidden shrink-0"
                  >
                    <img
                      src={pObj.thumbnail}
                      alt={pObj.title}
                      loading="lazy"
                      className="w-full h-full object-contain
                      group-hover:scale-110
                      transition-transform duration-300"
                    />
                  </div>

                  {/* Product Details */}

                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-medium
                      truncate group-hover:text-indigo-500
                      ${
                        isDark
                          ? "text-white"
                          : "text-slate-800"
                      }`}
                    >
                      {pObj.title}
                    </p>

                    <p className="text-xs text-gray-400 capitalize mt-1">
                      {pObj.category.replaceAll("-", " ")}
                    </p>

                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm font-bold text-indigo-500">
                        ${pObj.price}
                      </span>

                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Star
                          size={13}
                          className="fill-yellow-400 text-yellow-400"
                        />

                        {pObj.rating}
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-gray-400
                    group-hover:text-indigo-500
                    transition-colors shrink-0"
                  />
                </Link>
              ))}
            </div>
          ) : (
            // Empty Search State

            <div className="flex flex-col items-center py-8 px-4">
              <Search
                size={35}
                className="text-gray-300 mb-3"
              />

              <p
                className={`font-semibold text-sm ${
                  isDark ? "text-white" : "text-gray-700"
                }`}
              >
                No products found
              </p>

              <p className="text-xs text-gray-400 mt-1">
                Try searching for something else
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;