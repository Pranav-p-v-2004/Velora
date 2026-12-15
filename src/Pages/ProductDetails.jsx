import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import { getProductById } from "../services/api";
import { addToCart } from "../redux/slices/cartSlice";
import { toggleWishlist } from "../redux/slices/wishlistSlice";

import {
  FiShoppingBag,
  FiHeart,
  FiArrowLeft,
  FiMinus,
  FiPlus,
} from "react-icons/fi";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProductById(id);

        setProduct(data);
        setSelectedImage(data.thumbnail);
        setQuantity(1);
      } catch (err) {
        setError(err.message || "Unable to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="py-32 text-center text-gray-500">Loading product...</div>
        
      
    );
  }

  if (error || !product) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-2xl font-semibold">Product Not Found</h2>
        <Link to="/shop" className="mt-5 inline-block text-[#A47C4F]">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(product));
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F7F4] px-6 py-12 md:px-12">

      <div className="mx-auto max-w-7xl">

        <Link to="/shop" className="mb-10 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#A47C4F]">
          <FiArrowLeft /> Back to Shop</Link>
        

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Product Images */}
          <div>
            <div className="overflow-hidden rounded-2xl bg-[#EEE9E0]">
              <img
                src={selectedImage}
                alt={product.title}
                className="h-[400px] w-full object-contain p-8 md:h-[550px]"
              />
            </div>

            <div className="mt-5 flex gap-3 overflow-x-auto">
              {[...new Set([product.thumbnail, ...(product.images || [])])].map(
                (image, index) => (
                  <button
                    key={image}
                    onClick={() => setSelectedImage(image)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-white ${
                      selectedImage === image
                        ? "border-[#A47C4F]"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.title} ${index + 1}`}
                      className="h-full w-full object-contain p-2"
                    />
                  </button>
                )
              )}
            </div>
          </div>

          {/* Product Information */}
          <div className="py-5">

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#A47C4F]"> {product.category}</p>
            <h1 className="text-3xl font-semibold leading-tight md:text-5xl"> {product.title}</h1>

            <div className="mt-5 flex items-center gap-3">
              <span className="text-sm text-[#B18A5B]"> ★ {product.rating}</span>
              <span className="text-sm text-gray-400">{product.availabilityStatus} </span>

            </div>

            <div className="mt-8 flex items-center gap-4">
              <span className="text-3xl font-semibold">${product.price.toFixed(2)}</span>
              <span className="text-sm text-gray-400 line-through">
                $
                {(
                  product.price /
                  (1 - product.discountPercentage / 100)
                ).toFixed(2)}
              </span>

              <span className="bg-[#E8E1D5] px-3 py-1 text-xs font-semibold text-[#8A6843]">
                {Math.round(product.discountPercentage)}% OFF
              </span>
            </div>

            <p className="mt-8 text-sm leading-8 text-gray-600">{product.description}</p>

            <div className="mt-8 border-y border-[#E5E0D8] py-6">
              <p className="mb-4 text-sm font-semibold">Quantity</p>

              <div className="flex items-center gap-5">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex h-10 w-10 items-center justify-center border border-[#D8D3CA]"
                  aria-label="Decrease quantity">
                  <FiMinus /></button>
                <span className="text-sm font-semibold"> {quantity}</span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex h-10 w-10 items-center justify-center border border-[#D8D3CA]"
                  aria-label="Increase quantity" >
                  <FiPlus /></button>
                
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-3 bg-[#242424] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#A47C4F]" >
                <FiShoppingBag />  Add to Cart </button>

              
              <button onClick={() => dispatch(toggleWishlist(product))}
                className="flex items-center justify-center gap-3 border border-[#242424] px-7 py-4 text-sm font-medium transition hover:bg-[#242424] hover:text-white">
              
                <FiHeart />
                Wishlist
              </button>
            </div>

            <div className="mt-10 space-y-3 text-sm text-gray-500">
              <p>✓ Secure shopping experience</p>
              <p>✓ Product details provided by DummyJSON</p>
              <p>✓ Availability: {product.stock} units</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;