import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import ProductGrid from "../Components/ProductGrid";
import Pagination from "../Components/Pagination";
import { fetchProducts } from "../redux/slices/productSlice";

const PRODUCTS_PER_PAGE = 12;
const categories = [
  { name: "All Products", slug: "all" },
  { name: "Smartphones", slug: "smartphones" },
  { name: "Mobile Accessories", slug: "mobile-accessories" },
  { name: "Laptops", slug: "laptops" },
  { name: "Tablets", slug: "tablets" },
  { name: "Men's Watches", slug: "mens-watches" },
  { name: "Women's Watches", slug: "womens-watches" },
  { name: "Sunglasses", slug: "sunglasses" },
  { name: "Fragrances", slug: "fragrances" },
];

const allowedCategories = categories
  .filter((category) => category.slug !== "all")
  .map((category) => category.slug);

const Shop = () => {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const selectedCategory = searchParams.get("category") || "all";

  useEffect(() => {
    if (products.length === 0 && !loading) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length, loading]);

  // Filter products by category and search
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) =>
      allowedCategories.includes(product.category)
    );

    if (selectedCategory !== "all") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (searchTerm.trim()) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()));

    }

    return result;
  }, [products, selectedCategory, searchTerm]);

  // Pagination
  const totalPages = Math.ceil(
    filteredProducts.length / PRODUCTS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchTerm]);

  // Category selection
  const handleCategoryChange = (category) => {
    if (category === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F7F4] px-5 py-12 md:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#A47C4F]"> VELORA COLLECTION</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[#242424] md:text-5xl">Explore All Products </h1>
          <p className="mt-3 text-sm text-gray-500"> Discover products that match your lifestyle. </p>         
         
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative w-full md:max-w-sm">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search products..."value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-full border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#A47C4F]"/>
   
          </div>
        </div>

        {/* Categories */}
        <div className="mb-9 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button key={category.slug}onClick={() => handleCategoryChange(category.slug)}
              className={`rounded-full px-5 py-2.5 text-sm capitalize transition ${
               selectedCategory === category.slug
                  ? "bg-[#242424] text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Product Count */}
        {!loading && !error && (
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#242424]">
              {selectedCategory === "all"
                ? "Our Products"
                : categories.find(
                    (category) => category.slug === selectedCategory
                  )?.name}
            </h2>

            <p className="text-sm text-gray-500">
              Showing{" "}
              {filteredProducts.length === 0 ? 0 : startIndex + 1}
              {" - "}
              {Math.min(
                startIndex + PRODUCTS_PER_PAGE,
                filteredProducts.length
              )}
              {" of "}
              {filteredProducts.length} products
            </p>
          </div>
        )}

        {/* Products */}
        {loading ? (
          <div className="py-20 text-center text-gray-500">
            Loading products...
          </div>
        ) : error ? (
          <div className="py-20 text-center text-red-500">
            {String(error)}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-20 text-center">
            <h3 className="text-xl font-semibold text-[#242424]">
              No Products Found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another category or search term.
            </p>
          </div>
        ) : (
          <>
            <ProductGrid products={currentProducts} />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>
    </main>
  );
};

export default Shop;