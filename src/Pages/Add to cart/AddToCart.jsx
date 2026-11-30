
import React, { useEffect, useState } from "react";
import add from "../../imges/shopping_cart-b0846037.png";
import { useNavigate } from "react-router-dom";
import { Button, Card, Typography } from "@material-tailwind/react";
import { FaRegTrashCan } from "react-icons/fa6";

const AddToCart = ({ aboutAdding, setAboutAdding, counter, setcounter }) => {
  const navigate = useNavigate();

  const go = () => {
    navigate("/");
  };

  const TABLE_HEAD = [
    "Product",
    "Unit Price",
    "Quantity",
    "Total Price",
    "Actions",
  ];

  const incress = (prod) => {
    const incressProduct = aboutAdding.map((product) => {
      if (product == prod) {
        product.item++;
      }
      return product;
    });

    setAboutAdding(incressProduct);
    setcounter((counter += 1));
  };

  const decress = (prod) => {
    const decressProduct = aboutAdding.map((product) => {
      if (product == prod) {
        if (product.item > 1) {
          product.item--;
          setcounter((counter -= 1));
        }
      }
      return product;
    });

    setAboutAdding(decressProduct);
  };

  const clear = () => {
    setAboutAdding([]);
    setcounter(0);
  };

  const del = (prod) => {
    const dellProduct = aboutAdding.filter((product) => {
      return product != prod;
    });

    setAboutAdding(dellProduct);
    setcounter(counter - prod?.item);
  };

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full min-h-screen bg-gray-100 dark:bg-blue-gray-900 py-10 px-3 sm:px-5 transition-colors duration-300">

      {aboutAdding.length == 0 ? (
        <div className="w-full min-h-[75vh] flex justify-center items-center">
          <div className="flex flex-col justify-center items-center gap-y-6 bg-white dark:bg-blue-gray-800 p-8 sm:p-12 rounded-3xl shadow-xl border border-gray-200 dark:border-blue-gray-700 max-w-lg w-full transition-colors">

            <div className="bg-green-50 dark:bg-blue-gray-900 rounded-full p-5">
              <img
                src={add}
                alt=""
                className="w-36 h-36 object-contain"
              />
            </div>

            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold capitalize text-gray-800 dark:text-white">
                Your Shopping Cart Is Empty
              </h2>

              <p className="text-gray-500 dark:text-gray-400 mt-3 text-sm leading-7">
                Looks like you haven't added anything to your cart yet.
                Start exploring our products and find something you love.
              </p>
            </div>

            <button
              onClick={go}
              className="font-bold capitalize rounded-xl bg-green-800 dark:bg-blue-gray-950 py-3.5 px-10 text-white shadow-lg hover:bg-green-700 dark:hover:bg-blue-gray-700 hover:shadow-xl transition-all duration-300"
              type="button"
            >
              Go Shopping Now
            </button>

          </div>
        </div>
      ) : (
        <div className="flex flex-col w-full min-h-screen items-center">

          <div className="w-full max-w-7xl mx-auto">

            {/* Page Header */}
            <div className="text-center mb-10">

              <span className="inline-block text-sm font-bold tracking-[4px] uppercase text-green-700 dark:text-gray-400">
                Your Shopping
              </span>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-3">
                Shopping Cart
              </h1>

              <p className="text-gray-500 dark:text-gray-400 mt-3 text-sm sm:text-base">
                Review your items and manage your order
              </p>

              <div className="w-16 h-1 bg-green-700 dark:bg-gray-500 rounded-full mx-auto mt-5"></div>

            </div>

            {/* Products Table */}
            <div className="w-full overflow-x-auto rounded-2xl shadow-lg border border-gray-200 dark:border-blue-gray-700">

              <Card className="w-full min-w-[750px] shadow-none rounded-none bg-white dark:bg-blue-gray-800">

                <table className="table-auto text-left w-full">

                  <thead>
                    <tr className="bg-green-900 dark:bg-blue-gray-900">
                      {TABLE_HEAD.map((head) => (
                        <th
                          key={head}
                          className="text-white p-5 text-center whitespace-nowrap border-b border-green-800 dark:border-blue-gray-700"
                        >
                          <Typography
                            variant="small"
                            className="font-bold uppercase tracking-wider text-xs text-white"
                          >
                            {head}
                          </Typography>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {aboutAdding &&
                      aboutAdding.map((item, index) => {
                        const isLast = index === aboutAdding.length - 1;

                        const classes = isLast
                          ? "p-4"
                          : "p-4 border-b border-gray-200 dark:border-blue-gray-700";

                        return (
                          <tr
                            key={index}
                            className={`text-center transition-colors duration-200 hover:bg-green-50 dark:hover:bg-blue-gray-700/60 bg-white dark:bg-blue-gray-800 text-gray-800 dark:text-white ${
                              !isLast
                                ? "border-b border-gray-200 dark:border-blue-gray-700"
                                : ""
                            }`}
                          >

                            {/* Product */}
                            <td className="p-5">
                              <Typography
                                variant="small"
                                className="font-semibold text-gray-800 dark:text-white"
                              >
                                {item?.title}
                              </Typography>
                            </td>

                            {/* Unit Price */}
                            <td className="p-5">
                              <Typography
                                variant="small"
                                className="font-medium text-gray-600 dark:text-gray-300 whitespace-nowrap"
                              >
                                {item?.price} EGP
                              </Typography>
                            </td>

                            {/* Quantity */}
                            <td className="p-5">
                              <Typography
                                as="a"
                                variant="small"
                                className="font-medium"
                              >
                                <div className="flex justify-center items-center">

                                  <div className="flex items-center bg-gray-100 dark:bg-blue-gray-950 rounded-xl border border-gray-300 dark:border-blue-gray-600 overflow-hidden">

                                    <button
                                      onClick={() => incress(item)}
                                      className="w-10 h-10 flex justify-center items-center bg-green-800 hover:bg-green-700 dark:bg-blue-gray-800 dark:hover:bg-blue-gray-700 text-white text-xl font-bold transition-colors"
                                      type="button"
                                    >
                                      +
                                    </button>

                                    <h1 className="w-12 text-center text-sm font-bold text-gray-800 dark:text-gray-800">
                                      {item?.item}
                                    </h1>

                                    <button
                                      onClick={() => decress(item)}
                                      className="w-10 h-10 flex justify-center items-center bg-green-800 hover:bg-green-700 dark:bg-blue-gray-800 dark:hover:bg-blue-gray-700 text-white text-xl font-bold transition-colors"
                                      type="button"
                                    >
                                      -
                                    </button>

                                  </div>
                                </div>
                              </Typography>
                            </td>

                            {/* Total Price */}
                            <td className="p-5">
                              <Typography
                                variant="small"
                                className="font-extrabold text-green-800 dark:text-white whitespace-nowrap"
                              >
                                {(item?.price * item.item).toFixed(2)} EGP
                              </Typography>
                            </td>

                            {/* Actions */}
                            <td className="p-5">
                              <Typography
                                variant="small"
                                className="font-normal"
                              >
                                <button
                                  onClick={() => del(item)}
                                  className="inline-flex items-center gap-2 font-bold capitalize rounded-lg bg-red-50 dark:bg-red-900/30 py-2.5 px-4 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white dark:hover:bg-red-600 dark:hover:text-white transition-all duration-300"
                                  type="button"
                                >
                                  <FaRegTrashCan />
                                  Delete
                                </button>
                              </Typography>
                            </td>

                          </tr>
                        );
                      })}
                  </tbody>

                </table>

              </Card>
            </div>

            {/* Cart Summary */}
            <div className="w-full bg-white dark:bg-blue-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-blue-gray-700 mt-8 overflow-hidden transition-colors duration-300">

              <div className="p-5 sm:p-7 flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Clear Cart */}
                <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">

                  <Button
                    onClick={clear}
                    className="flex items-center justify-center gap-2 font-bold capitalize text-sm text-white bg-red-600 hover:bg-red-700 shadow-none hover:shadow-lg transition-all rounded-xl px-6 py-3 w-full sm:w-auto"
                  >
                    <FaRegTrashCan className="text-base" />
                    Clear Cart
                  </Button>

                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Remove all products from your cart
                  </span>

                </div>

                {/* Total */}
                <div className="text-center md:text-right">

                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-2">
                    Total ({aboutAdding.length} Products)
                  </p>

                  <h1 className="text-2xl sm:text-3xl font-extrabold text-green-800 dark:text-white">
                    {aboutAdding &&
                      aboutAdding
                        .map((i) => i.price * i.item)
                        .reduce((x, y) => x + y)
                        .toFixed(2)}

                    <span className="text-base ml-2 text-gray-500 dark:text-gray-400">
                      EGP
                    </span>
                  </h1>

                </div>

              </div>

              {/* Footer Actions */}
              <div className="border-t border-gray-200 dark:border-blue-gray-700 p-5 sm:p-7 flex flex-col sm:flex-row justify-between items-center gap-4 bg-green-50 dark:bg-blue-gray-900/50">

                <button
                  onClick={go}
                  className="text-green-800 dark:text-gray-300 font-bold hover:text-green-950 dark:hover:text-white hover:underline transition-all"
                >
                  Continue Shopping
                </button>

                <Button
                  color="gray"
                  className="bg-green-800 hover:bg-green-700 dark:bg-blue-gray-900 dark:hover:bg-blue-gray-700 text-white shadow-md hover:shadow-lg rounded-xl px-10 py-3.5 w-full sm:w-auto transition-all"
                >
                  Check Out
                </Button>

              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default AddToCart;
