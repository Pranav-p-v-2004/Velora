import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { clearCart } from "../redux/slices/cartSlice";
import OrderSummary from "../Components/OrderSummary";
import OrderConfirmation from "../Components/OrderConfirmation";

const Checkout = () => {
  const dispatch = useDispatch();

  // Get Cart Items
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  // Customer Form State
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  // Order Status
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Calculate Subtotal
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  // Calculate Shipping
  const shipping =
    subtotal === 0 || subtotal >= 100 ? 0 : 10;

  // Calculate Total
  const total = subtotal + shipping;

  // Handle Input Changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Order Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) return;

    dispatch(clearCart());
    setOrderPlaced(true);
  };

  // Order Confirmation
  if (orderPlaced) {
    return <OrderConfirmation />;
  }

  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <main className="min-h-[60vh] px-6 py-24 text-center">

        <h1 className="text-3xl font-semibold">Your Cart is Empty</h1>         
        <p className="mt-4 text-sm text-gray-500">Add products before proceeding to checkout.</p>
        <Link to="/shop" className="mt-8 inline-block bg-[#242424] px-8 py-4 text-sm text-white transition hover:bg-[#A47C4F]" > Explore Products </Link>
          
      </main>
    );
  }

  return (
    <main className="min-h-screen px-6 py-16 md:px-12">

      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#A47C4F]"> Almost There</p>
        <h1 className="text-4xl font-semibold"> Checkout</h1>
  
        {/* Checkout Form */}
        <form id="checkout-form" onSubmit={handleSubmit} className="mt-12 grid gap-12 lg:grid-cols-3">

          {/* Customer Information */}
          <div className="space-y-8 lg:col-span-2">

            {/* Contact Information */}
            <section>

              <h2 className="mb-6 text-xl font-semibold">Contact Information</h2>
              <div className="grid gap-5 sm:grid-cols-2">

                <input
                  type="text" name="name" placeholder="Full Name"value={form.name}onChange={handleChange}required
                  className="border border-[#E5E0D8] bg-white px-5 py-4 text-sm outline-none focus:border-[#A47C4F]"/>
                

                <input type="email"name="email" placeholder="Email Address" value={form.email} onChange={handleChange}required
                  className="border border-[#E5E0D8] bg-white px-5 py-4 text-sm outline-none focus:border-[#A47C4F]" />
                <input type="tel" name="phone" placeholder="Phone Number" value={form.phone}onChange={handleChange} required                
                  className="border border-[#E5E0D8] bg-white px-5 py-4 text-sm outline-none focus:border-[#A47C4F] sm:col-span-2"/>
                
              </div>

            </section>

            {/* Shipping Address */}
            <section>

              <h2 className="mb-6 text-xl font-semibold">Shipping Address</h2>
                
              

              <div className="grid gap-5 sm:grid-cols-2">

                <input type="text" name="address" placeholder="Street Address" value={form.address} onChange={handleChange} required
                  className="border border-[#E5E0D8] bg-white px-5 py-4 text-sm outline-none focus:border-[#A47C4F] sm:col-span-2"/>
                
                <input type="text" name="city" placeholder="City" value={form.city} onChange={handleChange} required
                  className="border border-[#E5E0D8] bg-white px-5 py-4 text-sm outline-none focus:border-[#A47C4F]"/>

                 <input type="text" name="postalCode" placeholder="Postal Code" value={form.postalCode} onChange={handleChange} 
                  className="border border-[#E5E0D8] bg-white px-5 py-4 text-sm outline-none focus:border-[#A47C4F]"/>
                   

              </div>
            </section>

           
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">

            <OrderSummary
              cartItems={cartItems}
              subtotal={subtotal}
              shipping={shipping}
              total={total}
            />
          </div>
        </form>
      </div>
    </main>
  );
};

export default Checkout;