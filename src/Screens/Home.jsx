import React, { useContext } from "react";
import Navbar from "../Components/Navbar";
import ProductGrid from "../Components/ProductGrid";
import Carousal from "../Components/Carousal";
import { ThemeContext } from "../Store/ThemeProvider";
import { Link } from "react-router-dom";

import {
  ShoppingBag,
  TrendingUp,
  ArrowUpRight,
  Smartphone,
  Laptop,
  Shirt,
  Watch,
  Sparkles,
  Sofa,
  ArrowUp,
} from "lucide-react";

const Home = () => {
  const { theme } = useContext(ThemeContext);

  const isDark = theme === "dark";

  const categories = [
    {
      name: "Mobiles",
      icon: Smartphone,
      slug: "smartphones",
      color: "bg-blue-100 text-blue-600",
    },
    {
      name: "Laptops",
      icon: Laptop,
      slug: "laptops",
      color: "bg-purple-100 text-purple-600",
    },
    {
      name: "Fashion",
      icon: Shirt,
      slug: "mens-shirts",
      color: "bg-pink-100 text-pink-600",
    },
    {
      name: "Watches",
      icon: Watch,
      slug: "mens-watches",
      color: "bg-orange-100 text-orange-600",
    },
    {
      name: "Beauty",
      icon: Sparkles,
      slug: "beauty",
      color: "bg-rose-100 text-rose-600",
    },
    {
      name: "Furniture",
      icon: Sofa,
      slug: "furniture",
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark
          ? "bg-slate-950 text-white"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* Announcement Bar */}

      <div
        className="bg-linear-to-r from-indigo-600
        via-purple-600 to-indigo-600 text-white
        text-center text-xs md:text-sm font-medium
        py-2 px-4 tracking-wide"
      >
        ✨ Discover new arrivals and explore your favourites
      </div>

      {/* Navbar */}

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Hero Carousel */}

        <section
          className="mt-6 rounded-3xl overflow-hidden
          shadow-sm"
        >
          <Carousal />
        </section>

        {/* Categories */}

        <section className="mt-12">

          <div className="mb-6">
            <p
              className="text-indigo-500 text-xs
              uppercase font-bold tracking-widest mb-2"
            >
              Explore
            </p>

            <h2 className="text-2xl md:text-3xl font-bold">
              Shop by Category
            </h2>
          </div>

          <div
            className="grid grid-cols-3
            md:grid-cols-6 gap-3 md:gap-5"
          >
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  className={`group flex flex-col items-center
                  justify-center gap-4 py-6 rounded-2xl
                  border transition-all duration-300
                  hover:-translate-y-1 hover:shadow-lg
                  hover:border-indigo-400 ${
                    isDark
                      ? "bg-slate-900 border-slate-800"
                      : "bg-white border-gray-100"
                  }`}
                >
                  <div
                    className={`p-4 rounded-2xl
                    transition-transform duration-300
                    group-hover:scale-110 ${category.color}`}
                  >
                    <Icon size={28} strokeWidth={1.8} />
                  </div>

                  <p
                    className="text-xs md:text-sm
                    font-semibold group-hover:text-indigo-500"
                  >
                    {category.name}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured Products */}

        <section id="products" className="mt-14 mb-12">

          <div
            className="flex justify-between
            items-end mb-6"
          >
            <div>
              <div
                className="flex items-center gap-2
                text-indigo-500 mb-2"
              >
                <TrendingUp size={18} />

                <span
                  className="text-xs font-bold
                  uppercase tracking-widest"
                >
                  Discover
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold">
                Featured Products
              </h2>

              <p
                className={`text-sm mt-2 ${
                  isDark
                    ? "text-slate-400"
                    : "text-slate-500"
                }`}
              >
                Find something you'll love.
              </p>
            </div>
          </div>

          <ProductGrid />

        </section>

        {/* Promotional Banner */}

        <section
          className="relative overflow-hidden rounded-3xl
          bg-linear-to-r from-indigo-600
          to-purple-600 p-8 md:p-12 mb-14"
        >
          <div
            className="absolute -right-16 -top-16
            w-64 h-64 rounded-full bg-white/10"
          />

          <div
            className="absolute right-28 -bottom-24
            w-56 h-56 rounded-full bg-white/10"
          />

          <div className="relative z-10">

            <p
              className="text-indigo-200 text-xs
              uppercase tracking-widest font-semibold"
            >
              Join Shopsy
            </p>

            <h2
              className="text-white text-3xl
              md:text-4xl font-extrabold mt-3"
            >
              Your next favourite
              <br />
              is waiting.
            </h2>

            <p className="text-indigo-100 mt-4 text-sm">
              Create your account and explore more.
            </p>

            <Link
              to="/signup"
              className="inline-flex items-center gap-2
              bg-white text-indigo-600 font-semibold
              px-6 py-3 rounded-xl mt-6
              hover:scale-105 transition-transform
              duration-300"
            >
              Get Started

              <ArrowUpRight size={18} />
            </Link>

          </div>
        </section>

      </main>

      {/* Footer */}

      <footer className="bg-slate-950 text-white">

        <div
          className="max-w-7xl mx-auto px-6 md:px-8
          py-12 grid grid-cols-2 md:grid-cols-4 gap-10"
        >
          {/* Brand */}

          <div className="col-span-2 md:col-span-1">

            <Link
              to="/"
              className="flex items-center gap-2"
            >
              <ShoppingBag
                size={28}
                className="text-indigo-400"
              />

              <h2 className="text-2xl font-extrabold">
                Shop
                <span className="text-indigo-400">
                  sy
                </span>
              </h2>
            </Link>

            <p
              className="text-slate-400 text-sm
              mt-4 leading-6"
            >
              Discover products for your everyday life.
              Shop smarter with Shopsy.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="font-semibold mb-4">
              Quick Links
            </h3>

            <div
              className="flex flex-col gap-3
              text-sm text-slate-400"
            >
              <Link to="/" className="hover:text-white">
                Home
              </Link>

              <Link
                to="/wishlist"
                className="hover:text-white"
              >
                Wishlist
              </Link>

              <Link to="/cart" className="hover:text-white">
                Shopping Cart
              </Link>

              <Link
                to="/signup"
                className="hover:text-white"
              >
                My Account
              </Link>
            </div>
          </div>

          {/* Categories */}

          <div>
            <h3 className="font-semibold mb-4">
              Categories
            </h3>

            <div
              className="flex flex-col gap-3
              text-sm text-slate-400"
            >
              {categories.slice(0, 4).map((category) => (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  className="hover:text-white"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Back To Top */}

          <div>
            <h3 className="font-semibold mb-4">
              Explore More
            </h3>

            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              className="flex items-center gap-2
              bg-slate-800 hover:bg-indigo-600
              text-sm px-5 py-3 rounded-xl
              transition-colors duration-300
              cursor-pointer"
            >
              Back to top

              <ArrowUp size={17} />
            </button>
          </div>
        </div>

        {/* Copyright */}

        <div
          className="border-t border-slate-800
          text-center py-5 text-sm text-slate-400"
        >
          © {new Date().getFullYear()} Shopsy. All rights reserved.
        </div>

      </footer>
    </div>
  );
};

export default Home;