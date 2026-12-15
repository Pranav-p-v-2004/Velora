import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";

const OrderConfirmation = () => {
  return (
    <main className="flex min-h-[65vh] items-center justify-center px-6 py-20">

      <div className="max-w-lg text-center">

        {/* Success Icon */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
          <FaCheck />
        </div>

        {/* Heading */}
        <h1 className="mt-8 text-3xl font-semibold">
          Order Confirmed!
        </h1>

        <p className="mt-4 text-sm leading-7 text-gray-500">
          Thank you for shopping with VELORA.
          Your order has been placed successfully.
        </p>

        {/* Button */}
        <Link
          to="/shop"
          className="mt-8 inline-block bg-[#242424] px-8 py-4 text-sm text-white transition hover:bg-[#A47C4F]"
        >
          Continue Shopping
        </Link>

      </div>

    </main>
  );
};

export default OrderConfirmation;