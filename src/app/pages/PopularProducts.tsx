import { GetStaticProps } from "next";
import ProductCard from "../components/ProductCard";
import productsData from "../data/products_data.json";

const PopularProducts = () => {
  return (
    <div className="px-8 py-6">
      <h1 className="text-2xl font-bold mb-6">Popular Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 overflow-hidden">
        {productsData.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
};

export default PopularProducts;
