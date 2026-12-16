import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiArrowLeft,
} from "react-icons/fi";

const NotFound = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F5F3EF] px-6 py-16">

      {/* Background Number */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <span className="select-none text-[45vw] font-black leading-none tracking-tighter text-[#EAE7E1]">404</span>

      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl">

        {/* Top Label */}
        <div className="flex items-center justify-between border-b border-[#D8D3CA] pb-5">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#242424]"> Lost / Found</span>
           
          <span className="text-xs uppercase tracking-[0.2em] text-gray-500"> Error — 404</span>

        </div>

        {/* Main Section */}
        <div className="flex min-h-[480px] flex-col items-center justify-center text-center">

          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.4em] text-[#A47C4F]"> Oops! Something went wrong</p>
          <h1 className="font-serif text-5xl font-medium leading-tight tracking-tight text-[#242424] sm:text-7xl md:text-8xl"> This page is

            <br />
            <span className="italic text-[#A47C4F]">  nowhere to be found.</span></h1>
          <p className="mt-8 max-w-md text-sm leading-8 text-[#77736D]">
            The page you're searching for might have been removed,
            renamed, or is temporarily unavailable.
            Let's get you back on track. </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">

            <Link
              to="/"
              className="group flex items-center gap-3 bg-[#242424] px-9 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-[#A47C4F]"
            >
              <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />Back to Homepage </Link>
            <Link
              to="/products"
              className="group flex items-center gap-2 border border-[#242424] px-9 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#242424] transition-all duration-300 hover:bg-[#242424] hover:text-white"
            >Explore Collection
              
              <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#D8D3CA] pt-5 sm:flex-row">

          <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500"> Don't worry, great things are still ahead.</p>
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A47C4F]"> Back to discovering</p>
           

        </div>

      </div>

    </main>
  );
};

export default NotFound;