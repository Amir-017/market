import ProductCard from "../../Components/ProductCard";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button } from "@material-tailwind/react";
import { useNavigate } from "react-router-dom";
const SearchProducts = ({ checkSearch }) => {
  const [search, setSearch] = useState([]);
  const [Loading, setLoading] = useState(false);
  setTimeout(() => {
    setLoading(true);
  }, 1300);
  const searchItem = () => {
    axios({
      method: "get",
      url: `https://dummyjson.com/products/search?q=${checkSearch}`,
    }).then((data) => setSearch(data.data.products));
  };
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo(0, 0);
    searchItem();
    if (!checkSearch) {
      navigate("/");
    }
  }, [checkSearch && checkSearch]);
  const navigate = useNavigate();

  const back = () => {
    navigate("/");
  };

  return (
    <div className="w-full  ">
      {Loading ? (
        <div className="w-full dark:bg-blue-gray-900 bg-[#EAEAEA]">
          <div className="container mx-auto">
            <div className="w-full h-40 pt-[2em]">
              <div className="w-full dark:bg-blue-gray-800 bg-[#EAEAEA]  h-20  rounded-xl flex flex-col md:flex-row shadow-lg mb-20  justify-between  ">
                <div className="flex ">
                  <div className="w-1 h-20 bg-green-500 rounded"></div>
                  <h1 className="text-gray-700 dark:text-white text-2xl ms-3  font-bold h-20 flex items-center">
                    Your Result Based On : {"  "}
                    <span className="ms-2 text-green-900 dark:text-green-300 font-bold">
                      {checkSearch}
                    </span>
                  </h1>
                </div>
                <div className=" h-20 flex">
                  <Button
                    variant="text"
                    className="flex items-center gap-2 dark:text-white"
                    onClick={back}
                  >
                    Back To Main{" "}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                      />
                    </svg>
                  </Button>
                </div>
              </div>
            </div>
            <div className="w-full text-black my-10 text-xl font-bold dark:text-white">
              Product Quantity :{" "}
              <span className="text-green-900 dark:text-green-300 ">
                {search && search.length}
              </span>
              <hr className="border-t-2 border-gray-500" />
            </div>
            <div className="w-full grid grid-cols-1 gap-4 justify-items-center items-center md:grid-cols-3 lg:grid-cols-4 pb-10">
              {search.length > 0 ? (
                search.map((prod, i) => (
                  <div className="" key={i}>
                    <ProductCard product={prod} />
                  </div>
                ))
              ) : (
                <div className="w-full h-[31vh]"></div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full h-[80vh] dark:bg-blue-gray-900 bg-[#EAEAEA] flex justify-center items-center ">
          <div className="loader"></div>
        </div>
      )}
    </div>
  );
};

export default SearchProducts;
