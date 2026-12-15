import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="bg-[#EEE9E0] px-6 py-20">
      <div className="mx-auto max-w-3xl text-center">

        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#A47C4F]">  Stay Updated</p>
        <h2 className="text-3xl font-semibold tracking-tight md:text-5xl"> A little more VELORA.<br />Straight to your inbox.</h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-gray-600">Join our newsletter for exclusive updates, new arrivals
          and special offers. </p>

        <form onSubmit={handleSubmit} className="mx-auto mt-9 flex max-w-xl border-b border-[#242424] pb-3">
          <input type="email"  value={email} onChange={(e) => setEmail(e.target.value)}placeholder="Enter your email address" required
           className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"/>   
          <button type="submit"className="flex items-center gap-2 text-sm font-semibold transition hover:text-[#A47C4F]">Subscribe
            <FiArrowUpRight className="text-lg" /> </button></form>

        {subscribed && (
          <p className="mt-4 text-sm text-green-700">Thank you for subscribing!</p>

        )}
      </div>
    </section>
  );
};

export default Newsletter;