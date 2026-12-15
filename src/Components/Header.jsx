import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiSearch,FiHeart,FiShoppingBag,FiMenu, FiX,} from "react-icons/fi";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const navClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive
        ? "text-[#B18A5B]"
        : "text-[#333] hover:text-[#B18A5B]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">

        <Link to="/" className="text-2xl font-bold tracking-[0.2em] text-[#242424]">VELORA<span className="text-[#B18A5B]">.</span> </Link>

        <nav className="hidden items-center gap-9 md:flex">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/shop" className={navClass}>Shop</NavLink>
          <NavLink to="/wishlist" className={navClass}>Wishlist</NavLink>
          <NavLink to="/cart" className={navClass}>Cart</NavLink>
        </nav>

        <div className="flex items-center gap-5">

          <Link   to="/shop"className="text-xl transition hover:text-[#B18A5B]"aria-label="Search products"><FiSearch /> </Link>
          
  
            
         

          <Link to="/wishlist" className="relative text-xl transition hover:text-[#B18A5B]"aria-label="Wishlist"> <FiHeart />{wishlistItems.length > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#B18A5B] text-[10px] text-white">
            {wishlistItems.length} </span>
 
            )}
          </Link>

          <Link to="/cart"className="relative text-xl transition hover:text-[#B18A5B]"aria-label="Cart"><FiShoppingBag /> {cartCount > 0 && (
           <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#B18A5B] text-[10px] text-white"> {cartCount} 
    
              </span>
            )}
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}className="text-xl md:hidden"aria-label="Toggle menu"> {menuOpen ? <FiX /> : <FiMenu />} </button>

        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-5 border-t border-gray-200 bg-[#FAF9F6] px-6 py-6 md:hidden">
          {[
            ["Home", "/"],
            ["Shop", "/shop"],
            ["Wishlist", "/wishlist"],
            ["Cart", "/cart"],
          ].map(([name, path]) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              className={navClass}
            >
              {name}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;