
import React from "react";
import { Typography } from "@material-tailwind/react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full bg-green-900 dark:bg-blue-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5 w-fit">
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-green-700 dark:bg-blue-gray-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-6 h-6 text-green-300 dark:text-blue-gray-300"
                >
                  <path d="M3 3h2l2.4 12.5a2 2 0 0 0 2 1.5h8.8a2 2 0 0 0 2-1.6L22 7H6" />
                  <circle cx="10" cy="21" r="1" />
                  <circle cx="19" cy="21" r="1" />
                </svg>
              </div>

              <span className="text-2xl font-extrabold tracking-wider">
                MARKET
              </span>
            </Link>

            <p className="text-sm leading-7 text-gray-300 max-w-xs">
              Your favorite place to shop. Discover amazing products and enjoy
              a simple and comfortable shopping experience.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">

              <p
                
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className=" cursor-pointer w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-green-600 dark:hover:bg-blue-gray-400 transition-all duration-300"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
                </svg>
              </p>

              <p
                
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="cursor-pointer w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-green-600 dark:hover:bg-blue-gray-400 transition-all duration-300"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
                </svg>
              </p>


              <a
                href="https://github.com/Amir-017"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="cursor-pointer w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-green-600 dark:hover:bg-blue-gray-400  transition-all duration-300"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.8 2.2 3.1 1.5.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.5 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.5.1-3 0 0 1-.3 3.1 1.2a10.7 10.7 0 0 1 5.7 0c2.1-1.5 3.1-1.2 3.1-1.2.6 1.5.2 2.7.1 3 .8.8 1.2 1.8 1.2 3 0 4.2-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative w-fit">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-10 h-1 rounded-full bg-green-400 dark:bg-blue-gray-400"></span>
            </h3>

            <ul className="space-y-4 text-sm text-gray-300 ">
              <li>
                <Link to="/" className="hover:text-green-400 hover:translate-x-1  dark:hover:text-blue-gray-400 inline-block transition-all">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/adding" className="hover:text-green-400 hover:translate-x-1 dark:hover:text-blue-gray-400 inline-block transition-all">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-green-400 hover:translate-x-1 dark:hover:text-blue-gray-400 inline-block transition-all">
                  Search Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative w-fit">
              Customer Service
              <span className="absolute -bottom-2 left-0 w-10 h-1 rounded-full bg-green-400 dark:bg-blue-gray-400"></span>
            </h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li>
                <a  className="hover:text-green-400 hover:translate-x-1 dark:hover:text-blue-gray-400 cursor-pointer inline-block transition-all">
                  About Us
                </a>
              </li>
              <li>
                <a  className="hover:text-green-400 hover:translate-x-1 dark:hover:text-blue-gray-400 cursor-pointer inline-block transition-all">
                  Contact Us
                </a>
              </li>
              <li>
                <a className="hover:text-green-400 hover:translate-x-1 dark:hover:text-blue-gray-400 cursor-pointer inline-block transition-all">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a  className="hover:text-green-400 hover:translate-x-1 dark:hover:text-blue-gray-400 cursor-pointer inline-block transition-all">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Shopping */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative w-fit">
              Start Shopping
              <span className="absolute -bottom-2 left-0 w-10 h-1 rounded-full bg-green-400 dark:bg-blue-gray-400"></span>
            </h3>

            <p className="text-sm leading-7 text-gray-300 mb-5">
              Find everything you need in one place. Enjoy exploring our
              products and have a great shopping experience.
            </p>

            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 hover:bg-green-600 dark:bg-blue-gray-800 dark:hover:bg-blue-gray-700 px-5 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-1 shadow-lg"
            >
              Shop Now

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-4 h-4"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/15 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">

          <Typography className="text-sm text-gray-300 text-center">
            2024 MARKET. All rights reserved.
          </Typography>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-green-400 transition-colors"
          >
            Back to top

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
