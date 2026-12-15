import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { FiHeart, FiTrash2 } from "react-icons/fi";

import { removeFromWishlist } from "../redux/slices/wishlistSlice";
import ProductGrid from "../Components/ProductGrid";

const Wishlist = () => {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  return (
    <main className="min-h-screen px-6 py-16 md:px-12">
      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#A47C4F]">Your Collection</p>
        <h1 className="text-4xl font-semibold">My Wishlist</h1>
        <p className="mt-4 text-sm text-gray-500">{wishlistItems.length} saved products</p>
        {wishlistItems.length === 0 ? (
          <div className="py-24 text-center">
            <FiHeart className="mx-auto text-5xl text-gray-300" />
            <h2 className="mt-6 text-2xl font-semibold">Your Wishlist is Empty</h2>
            <p className="mt-3 text-sm text-gray-500"> Save your favourite products to find them here.</p>
            <Link to="/shop" className="mt-8 inline-block bg-[#242424] px-8 py-4 text-sm text-white hover:bg-[#A47C4F]">  Explore Products</Link>
 
          </div>
        ) : (
          <>
            <div className="mt-12">
              <ProductGrid products={wishlistItems} />
            </div>

            <div className="mt-10 text-right">
              <button onClick={() =>
                  wishlistItems.forEach((item) =>
                    dispatch(removeFromWishlist(item.id))
                  )
                }
                className="inline-flex items-center gap-2 text-sm text-red-500 hover:text-red-700">
              
                <FiTrash2 />Clear Wishlist 
              </button>
            </div>
          </>
        )}

      </div>
    </main>
  );
};

export default Wishlist;