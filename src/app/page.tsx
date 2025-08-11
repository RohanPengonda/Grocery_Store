import Navbar from "./components/Navbar";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import FeaturedCategories from "./components/FeaturedCategories";
import PopularProducts from "./pages/PopularProducts";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Navbar />;
      <HeroBanner />
      <FeaturedCategories />
      <PopularProducts />
      <Footer />
    </>
  );
}
