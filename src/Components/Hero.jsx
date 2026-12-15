import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import landingImage from "../assets/images/landing.png";

const Hero = () => {
  return (
    <section className="bg-[#F8F7F4] px-5 py-12 md:px-12 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center overflow-hidden rounded-2xl bg-[#EEE9E0] md:grid-cols-2">

        {/* Hero Content */}
        <div className="px-7 py-14 md:px-14 md:py-20">

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#A47C4F]">The New Collection</p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#242424] md:text-6xl">Discover More.<br />Shop Better.</h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-gray-600 md:text-base">
            Explore a curated collection of products designed
            to bring quality, simplicity and style into your life.</p>

          <Link
            to="/shop"
            className="mt-9 inline-flex items-center gap-3 bg-[#242424] px-7 py-4 text-sm font-medium text-white transition duration-300 hover:bg-[#A47C4F]"
          >Explore Collection<FiArrowUpRight size={18} /></Link>
          <p className="mt-10 text-xs tracking-widest text-gray-500"> QUALITY · STYLE · SIMPLICITY</p>

        </div>

        {/* Hero Image */}
        <div className="h-80 md:h-full md:min-h-[550px]">
          <img  src={landingImage}alt="VELORA New Collection"className="h-full w-full object-cover"/>
          
        </div>

      </div>
    </section>
  );
};

export default Hero;