import ProductCard from "../../Components/ProductCard";
import axios from "axios";
import React, { useEffect, useState } from "react";


const Smartphones = () => {
  const [smartphones, setsmartPhone] = useState([]);
  const [Loading, setLoading] = useState(false);
  setTimeout(() => {
    setLoading(true);
  }, 1300);
  const getFrag = () => {
    axios({
      method: "get",
      url: "https://dummyjson.com/products/category/smartphones",
      timeout: 10000,
    }).then((data) => setsmartPhone(data.data.products));
  };

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo(0, 0);
    getFrag();
  }, []);

  return (
    <div className="w-full  ">
      {Loading ? (
        <div className="w-full  dark:bg-blue-gray-900 bg-[#EAEAEA]">
          <div className="container mx-auto">
            <div className="w-full h-40 pt-[2em]">
              <div className="w-full dark:bg-blue-gray-800 bg-[#EAEAEA]  h-20  rounded-xl flex shadow-lg mb-20  items-center  ">
                <div className="w-1 h-20 dark:bg-black bg-green-500 rounded"></div>
                <h1 className="text-gray-500  text-2xl ms-3  font-bold  dark:text-white ">
                  SEE OUR Smart Phones
                </h1>
              </div>
            </div>

            <div className="w-full grid grid-cols-1 gap-4 justify-items-center items-center md:grid-cols-3 lg:grid-cols-4 pb-10">
              {smartphones.map((prod, i) => (
                <div className="" key={i}>
                  <ProductCard product={prod} />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full h-[80vh]  dark:bg-blue-gray-900 bg-[#EAEAEA] flex justify-center items-center ">
          {/* <Spinner color="green" className="w-16 h-16 " /> */}
          <div className="loader"></div>
        </div>
      )}
    </div>
  );
};

export default Smartphones;
