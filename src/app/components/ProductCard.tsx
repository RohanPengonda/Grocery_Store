import Image from "next/image";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { FaCartArrowDown } from "react-icons/fa";

type ProductProps = {
  title: string;
  category: string;
  rating: number;
  reviews: number;
  price: number;
  oldPrice: number;
  discount: number;
  image: string;
};

const ProductCard = ({
  title,
  category,
  rating,
  reviews,
  price,
  oldPrice,
  discount,
  image,
}: ProductProps) => {
  const stars = Array.from({ length: 5 }, (_, i) =>
    i < rating ? (
      <AiFillStar key={i} className="text-yellow-500" />
    ) : (
      <AiOutlineStar key={i} className="text-yellow-500" />
    )
  );

  return (
    <div className="border rounded-lg shadow-sm p-4 flex flex-col relative bg-white hover:shadow-lg transition">
      {/* Discount Tag */}
      <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 text-xs rounded-tl-md rounded-br-md">
        {discount}%
      </div>

      {/* Image */}
      <div className="flex justify-center">
        <Image
          src={image}
          className="bg-green-100 rounded-lg"
          alt={title}
          width={150}
          height={150}
        />
      </div>

      {/* Category */}
      <p className="text-gray-400 text-sm mt-2">{category}</p>

      {/* Title */}
      <h3 className="font-semibold text-lg">{title}</h3>

      {/* Rating */}
      <div className="flex items-center gap-1">
        {stars}
        <span className="text-gray-400 text-sm">({reviews})</span>
      </div>

      {/* Price */}

      <div className="flex items-center justify-between mt-2">
        <div>
          <span className="text-green-600 font-bold text-lg">$20.50</span>
          <span className="text-gray-400 line-through ml-2">$22.55</span>
        </div>
        <button className="bg-emerald-400 cursor-pointer text-white px-3 gap-2 py-3 rounded-lg flex items-center space-x-2">
          <FaCartArrowDown size={20} /> Add
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
