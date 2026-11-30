
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@material-tailwind/react";
import {
  FiShoppingCart,
  FiStar,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiCheckCircle,
} from "react-icons/fi";

const DetailsItem = ({ aboutAdding, setAboutAdding, setcounter, counter }) => {
  const [detailsProduct, setDetailsProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { id } = useParams();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo(0, 0);

    let isMounted = true;

    const getDetails = async () => {
      try {
        setLoading(true);
        setError(false);

        const { data } = await axios.get(
          `https://dummyjson.com/products/${id}`
        );

        if (isMounted) {
          setDetailsProduct(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(true);
          console.error(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getDetails();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const addition = (d) => {
    const check = aboutAdding.some((item) => item.id === d.id);

    if (check) {
      setcounter((prev) => prev + 1);

      setAboutAdding((prev) =>
        prev.map((product) =>
          product.id === d.id
            ? { ...product, item: product.item + 1 }
            : product
        )
      );
    } else {
      setcounter((prev) => prev + 1);
      setAboutAdding((prev) => [...prev, { ...d, item: 1 }]);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center bg-[#F4F7F4] dark:bg-blue-gray-900">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-green-800 border-t-transparent rounded-full animate-spin dark:border-green-500 dark:border-t-transparent"></div>
          <p className="text-gray-600 dark:text-gray-300 font-semibold">
            Loading product details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !detailsProduct.id) {
    return (
      <div className="min-h-[85vh] flex flex-col items-center justify-center gap-4 bg-[#F4F7F4] dark:bg-blue-gray-900">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Product Not Found
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Something went wrong while loading this product.
        </p>
      </div>
    );
  }

  const finalPrice = (
    detailsProduct.price -
    detailsProduct.price * (detailsProduct.discountPercentage / 100)
  ).toFixed(2);

  return (
    <section className="w-full min-h-screen bg-[#F4F7F4] dark:bg-blue-gray-900 py-10 px-4 md:px-8 transition-colors duration-300">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto mb-8">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Home <span className="mx-2 text-green-700">/</span>
          Products <span className="mx-2 text-green-700">/</span>
          <span className="font-semibold text-green-800 dark:text-green-400">
            {detailsProduct.category}
          </span>
        </p>
      </div>

      {/* Product Container */}
      <div className="max-w-7xl mx-auto bg-white dark:bg-blue-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-blue-gray-700">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 p-5 md:p-10">

          {/* Product Image */}
          <div className="flex flex-col gap-5">

            <div className="relative min-h-[350px] md:min-h-[500px] flex items-center justify-center bg-[#F5F8F5] dark:bg-blue-gray-900 rounded-2xl p-8 overflow-hidden">

              <span className="absolute top-5 left-5 bg-green-800 text-white text-sm font-bold px-4 py-2 rounded-full shadow-md">
                -{detailsProduct.discountPercentage}% OFF
              </span>

              <img
                src={detailsProduct.images?.[0]}
                alt={detailsProduct.title}
                className="w-full max-h-[420px] object-contain hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Product Gallery */}
            {detailsProduct.images?.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {detailsProduct.images.map((image, index) => (
                  <div
                    key={index}
                    className="min-w-[85px] h-20 p-2 rounded-xl bg-[#F5F8F5] dark:bg-blue-gray-900 border border-gray-200 dark:border-blue-gray-700"
                  >
                    <img
                      src={image}
                      alt={`${detailsProduct.title} ${index + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center py-2">

            {/* Category */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                {detailsProduct.category}
              </span>

              <span className="flex items-center gap-1 text-sm text-green-700 dark:text-green-400 font-semibold">
                <FiCheckCircle />
                Available
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
              {detailsProduct.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-5">
              <div className="flex items-center gap-1 text-yellow-500">
                <FiStar className="fill-yellow-500" />
                <span className="font-bold text-gray-800 dark:text-white">
                  {detailsProduct.rating}
                </span>
              </div>

              <span className="text-gray-400">|</span>

              <span className="text-sm text-gray-500 dark:text-gray-400">
                {detailsProduct.stock} items in stock
              </span>
            </div>

            {/* Description */}
            <div className="mt-7">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                Product Description
              </h3>

              <p className="text-gray-600 dark:text-gray-300 leading-8 text-sm md:text-base">
                {detailsProduct.description}
              </p>
            </div>

            {/* Brand */}
            <div className="grid grid-cols-2 gap-4 mt-7">

              <div className="bg-[#F5F8F5] dark:bg-blue-gray-900 rounded-xl p-4">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  Brand
                </p>
                <p className="font-bold text-gray-900 dark:text-white">
                  {detailsProduct.brand || "UNKNOWN"}
                </p>
              </div>

              <div className="bg-[#F5F8F5] dark:bg-blue-gray-900 rounded-xl p-4">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  SKU
                </p>
                <p className="font-bold text-gray-900 dark:text-white">
                  {detailsProduct.sku || "N/A"}
                </p>
              </div>

            </div>

            {/* Price Section */}
            <div className="mt-8 bg-[#F5F8F5] dark:bg-blue-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-blue-gray-700">

              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                Price
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-3xl md:text-4xl font-extrabold text-green-800 dark:text-green-400">
                  {finalPrice} EGP
                </h2>

                <span className="text-lg text-gray-400 line-through">
                  {detailsProduct.price} EGP
                </span>
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                Inclusive of applicable taxes
              </p>

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              <Button
                onClick={() => addition(detailsProduct)}
                color="green"
                size="lg"
                className="flex items-center justify-center gap-3 flex-1 bg-green-800 hover:bg-green-900 dark:bg-green-700 dark:hover:bg-green-800 shadow-lg hover:shadow-xl transition-all capitalize font-bold py-4"
              >
                <FiShoppingCart className="text-xl" />
                Add to Cart
              </Button>

              <button
                type="button"
                className="flex-1 py-4 px-6 rounded-lg border-2 border-green-800 text-green-800 dark:border-green-500 dark:text-green-400 font-bold hover:bg-green-800 hover:text-white dark:hover:bg-green-700 transition-all"
              >
                Buy Now
              </button>

            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 pt-7 border-t border-gray-200 dark:border-blue-gray-700">

              <div className="flex items-center gap-3">
                <FiTruck className="text-2xl text-green-700 dark:text-green-400 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-gray-800 dark:text-white">
                    Fast Delivery
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    Quick shipping
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FiShield className="text-2xl text-green-700 dark:text-green-400 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-gray-800 dark:text-white">
                    Secure Payment
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    Safe checkout
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FiRefreshCw className="text-2xl text-green-700 dark:text-green-400 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-gray-800 dark:text-white">
                    Easy Returns
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    Simple process
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default DetailsItem;
