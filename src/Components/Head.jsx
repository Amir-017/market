
import React, { useEffect, useState } from "react";
import {
  Menu,
  X,
  ShoppingCart,
  Sun,
  Moon,
  Search,
  ChevronDown,
  Menu as MenuIcon,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const navLinks = [
  { label: "Beauty", to: "/beatuy" },
  { label: "Fragrances", to: "/frag" },
  { label: "Furniture", to: "/furniture" },
  { label: "Groceries", to: "/groc" },
  { label: "Home Decoration", to: "/homeDeco" },
  { label: "Kitchen Accessories", to: "/kitchen" },
  { label: "Laptops", to: "/lap" },
];

const Head = ({
  openDrawer,
  counter,
  setCheckSearch,
  checkSearch,
  aboutAdding,
}) => {
  const navigate = useNavigate();

  const [openNav, setOpenNav] = useState(false);
  const [darkLight, setDarkLight] = useState(() => {
    return (
      localStorage.theme === "dark" ||
      document.documentElement.classList.contains("dark")
    );
  });
  const [openCart, setOpenCart] = useState(false);

  useEffect(() => {
    const handleWindowResize = () => {
      if (window.innerWidth >= 1024) {
        setOpenNav(false);
      }
    };

    window.addEventListener("resize", handleWindowResize);

    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkLight);
    localStorage.theme = darkLight ? "dark" : "light";
  }, [darkLight]);

  const toggleTheme = () => {
    setDarkLight((prev) => !prev);
  };

  const searchProd = (e) => {
    e.preventDefault();

    if (!checkSearch?.trim()) return;

    navigate("/search");
    setOpenNav(false);
  };

  const handleSearchChange = (e) => {
    setCheckSearch(e.target.value);
  };

  const cartItems = aboutAdding || [];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-green-100 bg-white shadow-sm transition-colors duration-300 dark:border-blue-gray-700 dark:bg-blue-gray-900">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">

        {/* Main Navbar */}
        <div className="flex min-h-[76px] items-center justify-between gap-4">

          {/* Logo + Drawer */}
          <div className="flex shrink-0 items-center gap-3">

            <button
              onClick={openDrawer}
              type="button"
              aria-label="Open sidebar"
              className="rounded-xl p-2 text-green-800 transition hover:bg-green-100 dark:text-gray-200 dark:hover:bg-blue-gray-800"
            >
              <MenuIcon size={25} />
            </button>

            <Link
              to="/"
              className="text-2xl font-extrabold tracking-tight text-green-800 transition hover:text-green-600 sm:text-3xl dark:text-gray-100 dark:hover:text-gray-300"
            >
              Market
              <span className="text-green-500 dark:text-gray-400">.</span>
            </Link>

          </div>

          {/* Desktop Search */}
          <form
            onSubmit={searchProd}
            className="hidden max-w-[500px] flex-1 lg:block"
          >
            <div className="relative">
              <input
                type="search"
                value={checkSearch || ""}
                onChange={handleSearchChange}
                placeholder="Search for products..."
                className="h-11 w-full rounded-xl border border-green-200 bg-green-50/50 py-2 pl-4 pr-28 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:ring-2 focus:ring-green-100 dark:border-blue-gray-700 dark:bg-blue-gray-800 dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:border-gray-500 dark:focus:ring-blue-gray-700"
              />

              <button
                type="submit"
                disabled={!checkSearch?.trim()}
                className="absolute right-1.5 top-1/2 flex -translate-y-1/2 items-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-blue-gray-600 dark:hover:bg-blue-gray-500"
              >
                <Search size={16} />
                Search
              </button>
            </div>
          </form>

          {/* Desktop Actions */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              type="button"
              aria-label="Toggle theme"
              className="rounded-xl border border-green-100 bg-green-50 p-2.5 text-green-800 transition hover:bg-green-100 dark:border-blue-gray-700 dark:bg-blue-gray-800 dark:text-gray-200 dark:hover:bg-blue-gray-700"
            >
              {darkLight ? <Sun size={21} /> : <Moon size={21} />}
            </button>

            {/* Cart */}
            <div className="relative">
              <button
                onClick={() => setOpenCart((prev) => !prev)}
                type="button"
                aria-label="Shopping cart"
                className="relative rounded-xl border border-green-100 bg-green-50 p-2.5 text-green-800 transition hover:bg-green-100 dark:border-blue-gray-700 dark:bg-blue-gray-800 dark:text-gray-200 dark:hover:bg-blue-gray-700"
              >
                <ShoppingCart size={23} />

                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-green-700 px-1 text-xs font-bold text-white dark:bg-gray-500">
                  {counter || 0}
                </span>
              </button>

              {/* Cart Dropdown */}
              {openCart && (
                <>
                  <button
                    type="button"
                    aria-label="Close cart"
                    onClick={() => setOpenCart(false)}
                    className="fixed inset-0 z-40 cursor-default"
                  />

                  <div className="absolute right-0 top-14 z-50 w-[340px] overflow-hidden rounded-2xl border border-green-100 bg-white shadow-xl dark:border-blue-gray-700 dark:bg-blue-gray-900">

                    <div className="border-b border-green-100 p-4 dark:border-blue-gray-700">
                      <h3 className="font-bold text-gray-800 dark:text-gray-100">
                        Shopping Cart
                      </h3>

                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        You have {cartItems.length} items in your cart
                      </p>
                    </div>

                    {cartItems.length === 0 ? (
                      <div className="flex flex-col items-center gap-3 p-7 text-center">
                        <ShoppingCart
                          size={42}
                          className="text-green-700 dark:text-gray-400"
                        />

                        <h4 className="font-semibold text-gray-800 dark:text-gray-100">
                          Your cart is empty
                        </h4>

                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Start adding items to your cart.
                        </p>

                        <Link
                          to="/"
                          onClick={() => setOpenCart(false)}
                          className="mt-2 rounded-lg bg-green-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800 dark:bg-blue-gray-600 dark:hover:bg-blue-gray-500"
                        >
                          Shop Now
                        </Link>
                      </div>
                    ) : (
                      <>
                        <div className="max-h-[320px] space-y-2 overflow-y-auto p-3">
                          {cartItems.map((item, index) => (
                            <Link
                              to="/adding"
                              key={item._id || index}
                              onClick={() => setOpenCart(false)}
                              className="flex items-center justify-between gap-3 rounded-xl bg-green-50 p-3 transition hover:bg-green-100 dark:bg-blue-gray-800 dark:hover:bg-blue-gray-700"
                            >
                              <span className="line-clamp-2 text-sm font-medium text-gray-800 dark:text-gray-100">
                                {item.title}
                              </span>

                              {item.images?.[0] && (
                                <img
                                  src={item.images[0]}
                                  alt={item.title}
                                  className="h-12 w-12 shrink-0 rounded-lg object-cover"
                                />
                              )}
                            </Link>
                          ))}
                        </div>

                        <div className="border-t border-green-100 p-4 dark:border-blue-gray-700">
                          <Link
                            to="/adding"
                            onClick={() => setOpenCart(false)}
                            className="block w-full rounded-xl bg-green-700 py-3 text-center text-sm font-semibold text-white transition hover:bg-green-800 dark:bg-blue-gray-600 dark:hover:bg-blue-gray-500"
                          >
                            View Cart
                          </Link>
                        </div>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>

          </div>

          {/* Mobile Actions */}
          <div className="ml-auto flex items-center gap-2 lg:hidden">

            <button
              onClick={toggleTheme}
              type="button"
              aria-label="Toggle theme"
              className="rounded-xl border border-green-100 bg-green-50 p-2.5 text-green-800 dark:border-blue-gray-700 dark:bg-blue-gray-800 dark:text-gray-200"
            >
              {darkLight ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link
              to="/adding"
              aria-label="Shopping cart"
              className="relative rounded-xl border border-green-100 bg-green-50 p-2.5 text-green-800 dark:border-blue-gray-700 dark:bg-blue-gray-800 dark:text-gray-200"
            >
              <ShoppingCart size={20} />

              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-green-700 px-1 text-xs font-bold text-white dark:bg-gray-500">
                {counter || 0}
              </span>
            </Link>

            <button
              onClick={() => setOpenNav((prev) => !prev)}
              type="button"
              aria-label="Toggle navigation"
              className="rounded-xl bg-green-700 p-2.5 text-white transition hover:bg-green-800 dark:bg-blue-gray-700 dark:hover:bg-blue-gray-600"
            >
              {openNav ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center justify-center gap-1 border-t border-green-100 py-3 lg:flex dark:border-blue-gray-700">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-green-50 hover:text-green-800 dark:text-gray-300 dark:hover:bg-blue-gray-800 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Navigation */}
        {openNav && (
          <div className="border-t border-green-100 py-4 lg:hidden dark:border-blue-gray-700">

            {/* Mobile Search */}
            <form onSubmit={searchProd} className="mb-4">
              <div className="relative">
                <input
                  type="search"
                  value={checkSearch || ""}
                  onChange={handleSearchChange}
                  placeholder="Search for products..."
                  className="h-11 w-full rounded-xl border border-green-200 bg-green-50 py-2 pl-4 pr-24 text-sm text-gray-800 outline-none focus:border-green-600 dark:border-blue-gray-700 dark:bg-blue-gray-800 dark:text-gray-100"
                />

                <button
                  type="submit"
                  disabled={!checkSearch?.trim()}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-green-700 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50 dark:bg-blue-gray-600"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Mobile Links */}
            <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpenNav(false)}
                  className="rounded-xl bg-green-50 px-3 py-3 text-sm font-medium text-gray-700 transition hover:bg-green-100 hover:text-green-800 dark:bg-blue-gray-800 dark:text-gray-200 dark:hover:bg-blue-gray-700"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Cart Preview */}
            <div className="mt-4 rounded-xl border border-green-100 bg-green-50 p-4 dark:border-blue-gray-700 dark:bg-blue-gray-800">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">
                  Your Cart
                </h3>

                <span className="rounded-full bg-green-700 px-2.5 py-1 text-xs font-bold text-white dark:bg-gray-600">
                  {counter || 0} items
                </span>
              </div>

              {cartItems.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Your cart is empty.
                </p>
              ) : (
                <div className="space-y-2">
                  {cartItems.slice(0, 3).map((item, index) => (
                    <Link
                      key={item._id || index}
                      to="/adding"
                      onClick={() => setOpenNav(false)}
                      className="flex items-center justify-between gap-3 rounded-lg bg-white p-2 dark:bg-blue-gray-900"
                    >
                      <span className="line-clamp-1 text-sm text-gray-700 dark:text-gray-200">
                        {item.title}
                      </span>

                      {item.images?.[0] && (
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                      )}
                    </Link>
                  ))}
                </div>
              )}

              <Link
                to="/adding"
                onClick={() => setOpenNav(false)}
                className="mt-3 block rounded-lg bg-green-700 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-green-800 dark:bg-blue-gray-600 dark:hover:bg-blue-gray-500"
              >
                View Cart
              </Link>
            </div>

          </div>
        )}

      </div>
    </header>
  );
};

export default Head;
