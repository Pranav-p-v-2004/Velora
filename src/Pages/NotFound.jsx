import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

const NotFound = () => {
  return (
    <main className="flex min-h-[75vh] items-center justify-center px-6 py-20">
      <div className="text-center">
        <p className="text-8xl font-semibold tracking-tighter text-[#C9A77C] md:text-9xl">404</p>
        <h1 className="mt-6 text-3xl font-semibold">Page Not Found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-500"> The page you're looking for doesn't exist or may have been moved.</p>
        <Link  to="/" className="mt-9 inline-flex items-center gap-3 bg-[#242424] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#A47C4F]">
          <FiArrowLeft />Back to Home</Link>
 
      </div>
    </main>
  );
};

export default NotFound;