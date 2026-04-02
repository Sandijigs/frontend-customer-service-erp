import React, { useEffect, useState } from "react";
// import ArrowRight from "../../assets/arrow-right-black.svg";
// import ArrowLeft from "../../assets/arrow-left-black.svg";
import { IoMdArrowForward, IoMdArrowBack } from "react-icons/io";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange?: (page: number) => void;
  handlePrev?: () => void;
  handleNext?: () => void;
  setPagePerClick?: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  totalPages,
  currentPage,
  onPageChange,
  handlePrev,
  handleNext,
}) => {
  const [pages, setPages] = useState<(number | string)[]>([]);

  // const handleGoBack = () => {
  //   onPageChange(currentPage - 1);
  // };

  // const handleNext = () => {
  //   onPageChange(currentPage + 1);
  // };

  useEffect(() => {
    let _pages = [];

    if (totalPages <= 3) {
      _pages = Array(totalPages)
        .fill(0)
        .map((_, index) => index + 1);
    } else if (currentPage <= 3) {
      _pages = [1, 2, 3, "...", totalPages];
    } else if (currentPage === 3) {
      _pages = [1, 2, 3, "...", totalPages];
    } else if (currentPage >= totalPages - 2) {
      _pages = [1, "...", totalPages - 2, totalPages - 1, totalPages];
    } else {
      _pages = [
        1,
        2,
        3,
        currentPage,
        "...",
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    setPages(_pages);
  }, [totalPages, currentPage]);

  const handlePageClick = (page: number | string) => {
    console.log(typeof page, page);
    if (typeof page === "number" && onPageChange) {
      onPageChange(page);
    }
  };

  return (
    <div
      className={
        "flex items-center gap-2 justify-between bg-[#fff] py-[24px] px-[32px] font-inter"
      }
    >
      <button
        disabled={currentPage === 1}
        onClick={handlePrev}
        className={`px-[14px] py-[8px] flex items-center border border-gray-main rounded-md space-x-3 ${
          currentPage === 1 && `cursor-not-allowed`
        }`}
      >
        <IoMdArrowBack />
        <p>Previous</p>
      </button>

      <div className={`flex items-center space-x-1`}>
        {pages.map((page) => (
          <div
            key={page}
            className={`px-3 flex items-center justify-center font-redhat  font-normal  ${
              page === currentPage
                ? `bg-[#0D8061] w-[40px] h-[40px] text-white`
                : `w-[32px] h-[32px] text-[#667085]`
            }  rounded-md`}
            onClick={() => handlePageClick(page)}
          >
            <button onClick={() => handlePageClick(page)}>{page}</button>
          </div>
        ))}
      </div>

      <button
        disabled={currentPage === totalPages}
        onClick={handleNext}
        className={`px-[14px] py-[8px] flex items-center border border-gray-main rounded-md space-x-3 ${
          currentPage === totalPages && `cursor-not-allowed`
        }`}
      >
        <p>Next</p>
        {/* <img src={ArrowRight} alt="" /> */}
        <IoMdArrowForward />
      </button>
    </div>
  );
};

export default Pagination;
