import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import{removeFromCart,increaseQuantity, decreaseQuantity,}from "../redux/slices/cartSlice";
import {FiMinus,FiPlus,FiTrash2,FiShoppingBag,} from "react-icons/fi";

const Cart = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 10;

  const total = subtotal + shipping;

  return (
    <main className="min-h-screen px-6 py-16 md:px-12">
      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#A47C4F]">Your Selection</p>

        <h1 className="text-4xl font-semibold">Shopping Cart</h1>


        {cartItems.length === 0 ? (
          <div className="py-24 text-center">
            <FiShoppingBag className="mx-auto text-5xl text-gray-300" />

            <h2 className="mt-6 text-2xl font-semibold">Your Cart is Empty</h2>
              
            <p className="mt-3 text-sm text-gray-500">Discover something special for yourself.</p>
            <Link to="/shop" className="mt-8 inline-block bg-[#242424] px-8 py-4 text-sm text-white hover:bg-[#A47C4F]"> Continue Shopping</Link>

          </div>
        ) : (
          <div className="mt-12 grid gap-12 lg:grid-cols-3">

            {/* Cart Items */}
            <div className="space-y-6 lg:col-span-2">

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-5 border-b border-[#E5E0D8] pb-6 sm:flex-row"
                >
                  <div className="h-32 w-full shrink-0 rounded-xl bg-[#EEE9E0] sm:w-32">
                    <img src={item.thumbnail} alt={item.title} className="h-full w-full object-contain p-3" />

                  </div>

                  <div className="flex flex-1 flex-col justify-between">

                    <div className="flex justify-between gap-3">
                      <div>
                        <p className="text-xs capitalize text-gray-500">{item.category}</p>

                        <h3 className="mt-2 font-semibold">{item.title}</h3>

                        <p className="mt-2 text-sm font-medium">${item.price.toFixed(2)}</p>

                      </div>

                      <button onClick={() =>dispatch(removeFromCart(item.id))
                        }
                        className="h-fit text-gray-400 hover:text-red-500" aria-label="Remove product"><FiTrash2 /></button>
  
                      
                    </div>

                    <div className="mt-5 flex items-center gap-4">
                      <button onClick={() =>dispatch(decreaseQuantity(item.id)) 
                        }
                        className="flex h-8 w-8 items-center justify-center border border-[#D8D3CA]"aria-label="Decrease quantity"><FiMinus /> </button>
                    <span className="text-sm font-semibold"> {item.quantity} </span>                     
                      <button
                        onClick={() => dispatch(increaseQuantity(item.id))
                          
                        }
                        className="flex h-8 w-8 items-center justify-center border border-[#D8D3CA]"aria-label="Increase quantity"> <FiPlus /></button>

                    </div>

                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-xl bg-[#EEE9E0] p-7">
              <h2 className="text-xl font-semibold"> Order Summary</h2>

              <div className="mt-8 space-y-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span>  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                  
                  
                </div>

                <div className="border-t border-[#D8D3CA] pt-5">
                  <div className="flex justify-between text-base font-semibold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Link  to="/checkout" className="mt-8 block bg-[#242424] px-6 py-4 text-center text-sm font-medium text-white transition hover:bg-[#A47C4F]">
                Proceed to Checkout</Link>
              <Link to="/shop" className="mt-5 block text-center text-xs text-gray-500 hover:text-[#A47C4F]">Continue Shopping </Link>

            </div>

          </div>
        )}
      </div>
    </main>
  );
};

export default Cart;