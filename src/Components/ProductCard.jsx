import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiHeart, FiShoppingBag, FiArrowUpRight } from "react-icons/fi";
import { addToCart } from "../redux/slices/cartSlice";
import { toggleWishlist } from "../redux/slices/wishlistSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );
  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id
  );

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
  };

  return (
    <div className="group relative">

      {/* Product Image */}
      <div className="relative overflow-hidden rounded-xl bg-[#F1EEE8]">

        <Link to={`/product/${product.id}`}>
          <img src={product.thumbnail} alt={product.title} className="h-64 w-full object-contain p-5 transition duration-500 group-hover:scale-105 sm:h-72"/>        
        </Link>

        {/* Discount Badge */}
        {product.discountPercentage > 0 && (
          <span className="absolute left-3 top-3 bg-[#242424] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
            {Math.round(product.discountPercentage)}% OFF
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:bg-[#242424] hover:text-white ${
            isWishlisted ? "text-red-500" : "text-[#242424]"
          }`}
        >
          <FiHeart
            className={isWishlisted ? "fill-current" : ""}
          />
        </button>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-3 left-3 right-3 flex translate-y-3 items-center justify-center gap-2 bg-[#242424] py-3 text-xs font-medium uppercase tracking-wider text-white opacity-0 transition duration-300 hover:bg-[#A47C4F] group-hover:translate-y-0 group-hover:opacity-100"
        >
          <FiShoppingBag />
          Add to Cart
        </button>
      </div>

      {/* Product Information */}
      <div className="pt-4">

        <p className="mb-2 text-xs capitalize tracking-wide text-gray-500">{product.category}</p>

        <Link to={`/product/${product.id}`}><h3 className="line-clamp-1 text-sm font-medium text-[#242424] transition hover:text-[#A47C4F]">
            {product.title}</h3> </Link>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#242424]">  ${product.price} </span>

            <span className="text-xs text-gray-400 line-through">
              $
              {(
                product.price /
                (1 - product.discountPercentage / 100)
              ).toFixed(2)}
            </span>
          </div>
          <span className="text-xs text-gray-500">★ {product.rating} </span>
        </div>
        <Link to={`/product/${product.id}`} className="mt-3 inline-flex items-center gap-1 text-xs text-gray-500 transition hover:text-[#A47C4F]">
          View Details <FiArrowUpRight /></Link>
        
      </div>
    </div>
  );
};

export default ProductCard;