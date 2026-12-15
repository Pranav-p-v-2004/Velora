import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const PromoBanner = () => {
  return (
    <section className="px-6 py-16 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-2xl bg-[#242424] px-8 py-14 text-white md:flex-row md:px-16">

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C9A77C]"> Special Collection</p>
          <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-5xl"> Make Every Choice<br />
            a Little More Special. </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
            Discover thoughtfully selected products
            that match your everyday lifestyle.</p>        
        </div>

        <Link to="/shop"  className="inline-flex shrink-0 items-center gap-3 bg-[#C9A77C] px-7 py-4 text-sm font-semibold text-[#242424] transition hover:bg-white" >Shop Now<FiArrowUpRight className="text-lg" />
       </Link>

      </div>
    </section>
  );
};

export default PromoBanner;