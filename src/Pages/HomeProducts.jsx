
import React, { useEffect, useState } from "react";
import img1 from "../imges/slider_img_1-aa711fe6.jpg";
import img2 from "../imges/slider_img_2-ad43ef2a.jpg";
import axios from "axios";
import { Carousel } from "@material-tailwind/react";
import ProductCard from "../Components/ProductCard";

const AllProducts = ({ check }) => {
  const [products, setProducts] = useState([]);
  const [Loading, setLoading] = useState(false);

  const getProducts = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/products");
      setProducts(response.data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo(0, 0);

    getProducts();

    const timer = setTimeout(() => {
      setLoading(true);
    }, 1300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full bg-gray-100 transition-colors duration-300 dark:bg-blue-gray-900">


      {/* Hero Carousel */}
      <div className="px-3 pt-6 sm:px-5 lg:px-8">
        <Carousel
          className="container mx-auto overflow-hidden rounded-2xl shadow-lg"
          loop={true}
          autoplay={true}
          autoplayDelay={3000}
          transition={{ duration: 1 }}
        >
          <img
            src={img1}
            alt="Shopping Collection"
            className="h-[220px] w-full object-cover sm:h-[350px] lg:h-[450px]"
          />

          <img
            src={img2}
            alt="Fashion Collection"
            className="h-[220px] w-full object-cover sm:h-[350px] lg:h-[450px]"
          />

          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=85"
            alt="Sneakers Collection"
            className="h-[220px] w-full object-cover sm:h-[350px] lg:h-[450px]"
          />
        </Carousel>
      </div>

      {/* Products Section */}
      <section className="w-full bg-gray-100 py-10 transition-colors duration-300 dark:bg-blue-gray-900">

        <div className="container mx-auto px-4">

          {/* Section Title */}
          <div className="mb-10 flex h-20 items-center overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md dark:border-blue-gray-700 dark:bg-blue-gray-800">
            <div className="h-full w-1.5 shrink-0 rounded-r bg-green-700 dark:bg-gray-400"></div>

            <h1 className="ml-4 text-xl font-bold text-gray-700 sm:text-2xl dark:text-gray-100">
              SEE OUR PRODUCTS
            </h1>
          </div>

          {/* Loading */}
          {!Loading ? (
            <div className="flex h-[60vh] w-full items-center justify-center">
              <div className="loader"></div>
            </div>
          ) : products.length > 0 ? (
            <div className="grid w-full grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {products.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}

            </div>
          ) : (
            <div className="flex min-h-[40vh] items-center justify-center">
              <p className="text-lg font-semibold text-gray-600 dark:text-gray-300">
                No products found.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* Categories Sections */}
      <section className="flex flex-col gap-5 bg-gray-100 px-4 pb-12 dark:bg-blue-gray-900">

        <div className="container mx-auto">

          {[
            "Beauty",
            "Fragrances",
            "Furniture",
            "Groceries",
            "Home Decoration",
            "Accessories",
          ].map((category) => (
            <div
              key={category}
              className="mb-5 flex h-20 items-center overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:shadow-lg dark:border-blue-gray-700 dark:bg-blue-gray-800"
            >
              <div className="h-full w-1.5 shrink-0 rounded-r bg-green-700 dark:bg-gray-400"></div>

              <h2 className="ml-4 text-xl font-bold text-gray-700 sm:text-2xl dark:text-gray-100">
                SEE OUR {category}
              </h2>
            </div>
          ))}

        </div>

      </section>

    </div>
  );
};

export default AllProducts;
