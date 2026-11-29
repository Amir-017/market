import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Typography,
  Button,
} from "@material-tailwind/react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const image =
    product.images?.[product.images.length - 1] || product.thumbnail;
  const brand = product.brand || product.tags?.join(", ") || "UNKNOWN";

  return (
    <Card className="mt-2 flex h-full w-full max-w-[340px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-blue-gray-700 dark:bg-blue-gray-800">
      <CardHeader
        floated={false}
        shadow={false}
        color="transparent"
        className="relative m-0 h-[260px] overflow-hidden rounded-none bg-gray-50 p-4 dark:bg-blue-gray-700"
      >
        <span className="absolute left-4 top-4 z-10 max-w-[150px] truncate rounded-lg bg-green-700 px-3 py-2 text-xs font-bold capitalize text-white shadow-md dark:bg-gray-600">
          {product.category}
        </span>
        <img
          src={image}
          alt={product.title}
          className="h-full w-full rounded-xl object-contain transition-transform duration-500 hover:scale-110"
        />
      </CardHeader>

      <CardBody className="flex flex-1 flex-col bg-white p-5 dark:bg-blue-gray-800">
        <Typography
          variant="small"
          className="mb-2 text-center font-semibold text-green-700 dark:text-gray-300"
        >
          Brand:{" "}
          <span className="font-medium text-gray-700 dark:text-gray-200">
            {brand}
          </span>
        </Typography>

        <hr className="my-3 border-gray-200 dark:border-blue-gray-600" />

        <Typography
          variant="h6"
          className="line-clamp-2 min-h-[52px] text-center font-bold text-gray-800 dark:text-gray-100"
        >
          {product.title}
        </Typography>

        <div className="mt-auto pt-4 text-center">
          <Typography className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Price
          </Typography>
          <Typography className="mt-1 text-xl font-extrabold text-green-700 dark:text-gray-100">
            ${product.price}
          </Typography>
        </div>
      </CardBody>

      <CardFooter className="mt-auto bg-white px-5 pb-5 pt-0 dark:bg-blue-gray-800">
        <Link to={`/details/${product.id}`} className="block w-full">
          <Button className="flex w-full items-center justify-center rounded-xl border border-green-700 bg-green-700 py-3 text-sm font-bold capitalize text-white shadow-none transition-all duration-300 hover:border-green-800 hover:bg-green-800 hover:shadow-md dark:border-blue-gray-600 dark:bg-blue-gray-600 dark:hover:border-blue-gray-500 dark:hover:bg-blue-gray-500">
            Show Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    images: PropTypes.arrayOf(PropTypes.string),
    thumbnail: PropTypes.string,
    brand: PropTypes.string,
    tags: PropTypes.arrayOf(PropTypes.string),
    category: PropTypes.string,
    title: PropTypes.string,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }).isRequired,
};

export default ProductCard;