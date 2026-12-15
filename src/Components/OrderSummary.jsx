const OrderSummary = ({
  cartItems,
  subtotal,
  shipping,
  total,
}) => {
  return (
    <div className="h-fit rounded-xl bg-[#EEE9E0] p-7">

      <h2 className="text-xl font-semibold">
        Your Order
      </h2>

      {/* Cart Items */}
      <div className="mt-7 space-y-5">

        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <div className="flex items-center gap-3">

              <img
                src={item.thumbnail}
                alt={item.title}
                className="h-12 w-12 rounded-lg bg-white object-contain p-1"
              />

              <div>
                <p className="font-medium">
                  {item.title}
                </p>

                <p className="text-xs text-gray-500">
                  Qty: {item.quantity}
                </p>
              </div>

            </div>

            <span className="font-medium">
              ${(item.price * item.quantity).toFixed(2)}
            </span>

          </div>
        ))}

      </div>

      {/* Price Details */}
      <div className="mt-7 space-y-4 border-t border-[#D8D3CA] pt-6 text-sm">

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Shipping</span>

          <span>
            {shipping === 0
              ? "Free"
              : `$${shipping.toFixed(2)}`}
          </span>
        </div>

        <div className="flex justify-between border-t border-[#D8D3CA] pt-5 text-base font-semibold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

      </div>

      {/* Place Order Button */}
      <button
        type="submit"
        form="checkout-form"
        className="mt-8 w-full bg-[#242424] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#A47C4F]"
      >
        Place Order
      </button>

    </div>
  );
};

export default OrderSummary;