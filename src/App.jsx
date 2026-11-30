
import React, { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { Drawer } from "@material-tailwind/react";

import {
  X,
  Sparkles,
  ShoppingBag,
  Armchair,
  ShoppingBasket,
  Home,
  ChefHat,
  Laptop,
  Shirt,
  Footprints,
  Watch,
  Smartphone,
  Bike,
  Heart,
  Glasses,
  Tablet,
  Car,
  Gem,
} from "lucide-react";

import AllProducts from "./Pages/HomeProducts";
import Beatuy from "./Pages/ProductsOfPages/Beatuy";
import MensShoes from "./Pages/ProductsOfPages/MensShoes";
import Fragrances from "./Pages/ProductsOfPages/Fragrances";
import Furniture from "./Pages/ProductsOfPages/Furniture";
import Groceries from "./Pages/ProductsOfPages/Groceries";
import HomeDecoration from "./Pages/ProductsOfPages/HomeDecoration";
import KitchenAccesories from "./Pages/ProductsOfPages/KitchenAccesories";
import Laptops from "./Pages/ProductsOfPages/Laptops";
import MensShirts from "./Pages/ProductsOfPages/MensShirts";
import MensWatches from "./Pages/ProductsOfPages/MensWatches";
import MobileAccessories from "./Pages/ProductsOfPages/MobileAccessories";
import Motorcycle from "./Pages/ProductsOfPages/Motorcycle";
import SkinCare from "./Pages/ProductsOfPages/SkinCare";
import Smartphones from "./Pages/ProductsOfPages/Smartphones";
import SportsAccessories from "./Pages/ProductsOfPages/SportsAccessories";
import SunGlasses from "./Pages/ProductsOfPages/SunGlasses";
import Tablets from "./Pages/ProductsOfPages/Tablets";
import Tops from "./Pages/ProductsOfPages/Tops";
import Vehicle from "./Pages/ProductsOfPages/Vehicle";
import WomensBags from "./Pages/ProductsOfPages/WomensBags";
import WomensDresses from "./Pages/ProductsOfPages/WomensDresses";
import WomensJewellery from "./Pages/ProductsOfPages/WomensJewellery";
import WomensShoes from "./Pages/ProductsOfPages/WomensShoes";
import WomensWatches from "./Pages/ProductsOfPages/WomensWatches";

import DetailsItem from "./Pages/DetailsItem/DetailsItem";
import Footer from "./Components/Footer";
import AddToCart from "./Pages/Add to cart/AddToCart";
import SearchProducts from "./Pages/SearchPage/SearchProducts";
import Head from "./Components/Head";

// Sidebar Categories
const categories = [
  { name: "Beauty", path: "/beatuy", icon: Sparkles },
  { name: "Fragrances", path: "/frag", icon: Sparkles },
  { name: "Furniture", path: "/furniture", icon: Armchair },
  { name: "Groceries", path: "/groc", icon: ShoppingBasket },
  { name: "Home Decoration", path: "/homeDeco", icon: Home },
  { name: "Kitchen Accessories", path: "/kitchen", icon: ChefHat },
  { name: "Laptops", path: "/lap", icon: Laptop },
  { name: "Mens Shirts", path: "/shirts", icon: Shirt },
  { name: "Mens Shoes", path: "/shoes", icon: Footprints },
  { name: "Mens Watches", path: "/watches", icon: Watch },
  { name: "Mobile Accessories", path: "/mobile", icon: Smartphone },
  { name: "Motorcycle", path: "/motorcycle", icon: Bike },
  { name: "Skin Care", path: "/skincare", icon: Heart },
  { name: "Smartphones", path: "/smartphones", icon: Smartphone },
  { name: "Sports Accessories", path: "/sports", icon: ShoppingBag },
  { name: "Sunglasses", path: "/sunglasses", icon: Glasses },
  { name: "Tablets", path: "/tablets", icon: Tablet },
  { name: "Tops", path: "/tops", icon: Shirt },
  { name: "Vehicle", path: "/vehicle", icon: Car },
  { name: "Womens Bags", path: "/womensbags", icon: ShoppingBag },
  { name: "Womens Dresses", path: "/womensdresses", icon: Shirt },
  { name: "Womens Jewellery", path: "/womensjewellery", icon: Gem },
  { name: "Womens Shoes", path: "/womensshoes", icon: Footprints },
  { name: "Womens Watches", path: "/womenswatches", icon: Watch },
];

const App = () => {
  const [counter, setcounter] = useState(0);
  const [aboutAdding, setAboutAdding] = useState([]);
  const [open, setOpen] = useState(false);
  const [check, setCheck] = useState(false);
  const [checkSearch, setCheckSearch] = useState("");
  const [Loading, setLoading] = useState(false);

  // Loading Timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
    }, 1300);

    return () => clearTimeout(timer);
  }, []);

  // Open Sidebar
  const openDrawer = () => {
    setCheck(true);
    setOpen(true);
  };

  // Close Sidebar
  const closeDrawer = () => {
    setCheck(false);
    setOpen(false);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-blue-gray-900 transition-colors duration-300">

      {/* Sidebar */}
      <div className="removeShadowBlack">
        <Drawer
          open={open}
          handler={closeDrawer}
          placement="left"
          className="!w-[300px] sm:!w-[340px] !max-w-[85vw] !p-0 overflow-hidden bg-white dark:bg-blue-gray-900"
        >
          {/* Sidebar Header */}
          <div className="bg-green-800 dark:bg-blue-gray-800 px-5 py-6 flex items-center justify-between">
            <div>
              <h2 className="text-white text-xl font-extrabold tracking-wide">
                Market
              </h2>

              <p className="text-green-100 dark:text-gray-300 text-xs mt-1">
                Explore our categories
              </p>
            </div>

            <button
              onClick={closeDrawer}
              className="w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-white/20 transition-all"
              aria-label="Close sidebar"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Sidebar Categories */}
          <div className="h-[calc(100vh-100px)] overflow-y-auto px-4 py-5">

            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-3 mb-4">
              Shop By Category
            </p>

            <div className="flex flex-col gap-1">
              {categories.map((category) => {
                const Icon = category.icon;

                return (
                  <Link
                    key={category.path}
                    to={category.path}
                    onClick={closeDrawer}
                    className="group flex items-center gap-3 px-3 py-3 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-green-50 dark:hover:bg-blue-gray-800 hover:text-green-800 dark:hover:text-green-400 transition-all duration-200"
                  >
                    <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-blue-gray-800 group-hover:bg-green-100 dark:group-hover:bg-blue-gray-700 transition-colors">
                      <Icon className="w-[18px] h-[18px]" />
                    </span>

                    <span className="font-semibold text-sm flex-1">
                      {category.name}
                    </span>

                    <span className="text-gray-300 dark:text-gray-600 group-hover:text-green-700 dark:group-hover:text-green-400 transition-all">
                      →
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Sidebar Footer */}
            <div className="mt-6 mb-3 p-4 rounded-xl bg-green-50 dark:bg-blue-gray-800 border border-green-100 dark:border-blue-gray-700">
              <p className="text-sm font-bold text-green-900 dark:text-green-400">
                Happy Shopping!
              </p>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Find everything you need in one place.
              </p>
            </div>
          </div>
        </Drawer>
      </div>

      {/* Main Content */}
      <div
        className={`transition-all duration-300 ${
          check ? "blur-sm pointer-events-none select-none" : ""
        }`}
      >
        {/* Navbar */}
        <Head
          openDrawer={openDrawer}
          counter={counter}
          setcounter={setcounter}
          setCheckSearch={setCheckSearch}
          checkSearch={checkSearch}
          aboutAdding={aboutAdding}
        />

        {/* Pages Routes */}
        <Routes>
          <Route path="/" element={<AllProducts />} />

          <Route path="/beatuy" element={<Beatuy Loading={Loading} />} />

          <Route path="/frag" element={<Fragrances Loading={Loading} />} />

          <Route path="/furniture" element={<Furniture Loading={Loading} />} />

          <Route path="/groc" element={<Groceries Loading={Loading} />} />

          <Route
            path="/homeDeco"
            element={<HomeDecoration Loading={Loading} />}
          />

          <Route
            path="/kitchen"
            element={<KitchenAccesories Loading={Loading} />}
          />

          <Route path="/lap" element={<Laptops Loading={Loading} />} />

          <Route path="/shirts" element={<MensShirts Loading={Loading} />} />

          <Route path="/shoes" element={<MensShoes Loading={Loading} />} />

          <Route path="/watches" element={<MensWatches Loading={Loading} />} />

          <Route
            path="/mobile"
            element={<MobileAccessories Loading={Loading} />}
          />

          <Route
            path="/motorcycle"
            element={<Motorcycle Loading={Loading} />}
          />

          <Route path="/skincare" element={<SkinCare Loading={Loading} />} />

          <Route
            path="/smartphones"
            element={<Smartphones Loading={Loading} />}
          />

          <Route
            path="/sports"
            element={<SportsAccessories Loading={Loading} />}
          />

          <Route
            path="/sunglasses"
            element={<SunGlasses Loading={Loading} />}
          />

          <Route path="/tablets" element={<Tablets Loading={Loading} />} />

          <Route path="/tops" element={<Tops Loading={Loading} />} />

          <Route path="/vehicle" element={<Vehicle Loading={Loading} />} />

          <Route
            path="/womensbags"
            element={<WomensBags Loading={Loading} />}
          />

          <Route
            path="/womensdresses"
            element={<WomensDresses Loading={Loading} />}
          />

          <Route
            path="/womensjewellery"
            element={<WomensJewellery Loading={Loading} />}
          />

          <Route
            path="/womensshoes"
            element={<WomensShoes Loading={Loading} />}
          />

          <Route
            path="/womenswatches"
            element={<WomensWatches Loading={Loading} />}
          />

          {/* Cart */}
          <Route
            path="/adding"
            element={
              <AddToCart
                aboutAdding={aboutAdding}
                setAboutAdding={setAboutAdding}
                counter={counter}
                setcounter={setcounter}
                Loading={Loading}
              />
            }
          />

          {/* Product Details */}
          <Route
            path="/details/:id"
            element={
              <DetailsItem
                aboutAdding={aboutAdding}
                setAboutAdding={setAboutAdding}
                counter={counter}
                setcounter={setcounter}
                Loading={Loading}
              />
            }
          />

          {/* Search */}
          <Route
            path="/search"
            element={
              <SearchProducts
                checkSearch={checkSearch}
                Loading={Loading}
              />
            }
          />
        </Routes>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default App;
