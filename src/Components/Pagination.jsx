import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-12 flex items-center justify-center gap-3">

      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="rounded-lg border border-gray-200 bg-white p-2 text-gray-600 transition hover:bg-[#242424] hover:text-white disabled:opacity-40">
        <FiChevronLeft size={18} />
      </button>

      <span className="text-sm font-medium text-[#242424]">Page {currentPage} of {totalPages}</span>
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="rounded-lg border border-gray-200 bg-white p-2 text-gray-600 transition hover:bg-[#242424] hover:text-white disabled:opacity-40">
        <FiChevronRight size={18} />
      </button>

    </div>
  );
};

export default Pagination;