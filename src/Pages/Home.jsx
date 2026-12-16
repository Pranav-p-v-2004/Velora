import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import Hero from "../Components/Hero";
import CategoryList from "../Components/CategoryList";
import ProductGrid from "../Components/ProductGrid";
import PromoBanner from "../Components/PromoBanner";
import Newsletter from "../Components/Newsletter";

import { fetchProducts } from "../redux/slices/productSlice";
import { Link } from "react-router-dom";

const allowedCategories = [
  "smartphones",
  "mobile-accessories",
  "laptops",
  "tablets",
  "mens-watches",
  "womens-watches",
  "sunglasses",
  "fragrances",
];

const Home = () => {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  // Only selected category products
  const featuredProducts = useMemo(() => {
    return products
      .filter((product) =>
        allowedCategories.includes(product.category)
      )
      .slice(0, 8);
  }, [products]);

  return (
    <main className="bg-[#F8F7F4]">

      {/* Hero */}
      <Hero />

      {/* Categories */}
      <CategoryList />

      {/* Featured Products - Only One Product Section */}
      <section className="px-5 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#A47C4F]">Our Selection</p>

              <h2 className="text-3xl font-semibold tracking-tight text-[#242424] md:text-4xl"> Featured Products</h2>
              <p className="mt-3 text-sm text-gray-500"> Explore our handpicked collection.</p>  
              
            </div>

            <Link to="/shop" className="text-sm font-semibold text-[#A47C4F] transition hover:text-[#242424]"> View All Products →</Link>

          </div>

          {loading ? (
            <div className="py-16 text-center text-gray-500">
              Loading products...
            </div>
          ) : error ? (
            <div className="py-16 text-center text-red-500">
              {String(error)}
            </div>
          ) : featuredProducts.length > 0 ? (
            <ProductGrid products={featuredProducts} />
          ) : (
            <div className="py-16 text-center text-gray-500">
              No products available.
            </div>
          )}

        </div>
      </section>

      {/* Promo Banner */}
      <PromoBanner />

      {/* Newsletter */}
      <Newsletter />

    </main>
  );
};

export default Home;