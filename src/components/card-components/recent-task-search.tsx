import { CaretDownOutlined } from "@ant-design/icons";
import DateInput from "@/components/formkit/date-input";
import BaseButton from "@/components/base-components/base-button";
import { useState } from "react";
import SearchInput from "@/components/formkit/search-input";
import BaseInput from "@/components/base-components/base-input";

const RecentTaskSearch = () => {
  const [isPeriodVisible, setIsPeriodVisible] = useState(false);
  const showPeriods = () => {
    setIsPeriodVisible(!isPeriodVisible);
  };
  return (
    <>
      <div className=" w-full flex pt-[30px] items-center space-x-5  mb-10">
        <div className="  w-[60%] h-10">
          <SearchInput style="w-[100%]" placeholder="Search" />
        </div>
        <div className="  w-[14%] h-10">
          <BaseInput>
            <div
              className="bg-[#fafafa] w-[100%] h-[46px] p-2 flex items-center justify-between"
              onClick={showPeriods}
            >
              <p className=" text-12 text-grey font-bold">All</p>
              <CaretDownOutlined />
            </div>
          </BaseInput>
          {isPeriodVisible && (
            <div className="bg-[#fafafa] w-[100px] ml-[31px] p-[5px] z-10">
              <ul>
                <li className="border-b border-b-black-300 text-12 p-2 font-bold text-black">
                  All time
                </li>
                <li className="border-b border-b-black-300 text-12 p-2 font-bold text-black">
                  Last Year
                </li>
                <li className="border-b border-b-black-300 text-12 p-2 font-bold text-black">
                  Last month
                </li>
                <li className="border-b border-b-black-300 text-12 p-2 font-bold text-black">
                  This month
                </li>
                <li className="border-b border-b-black-300 text-12 p-2 font-bold text-black">
                  Last week
                </li>
                <li className="border-b border-b-black-300 text-12 p-2 font-bold text-black">
                  This week
                </li>
                <li className="border-b border-b-black-300 text-12 p-2 font-bold text-black">
                  Yesterday
                </li>
                <li className="border-b border-b-black-300 text-12 p-2 font-bold text-black">
                  Today
                </li>
              </ul>
            </div>
          )}
        </div>
        <div className="  w-[15%] h-10">
          <DateInput position="right-4" placeHolder="Select Date" />
        </div>

        <div className="   w-[15%] h-10 flex  justify-end">
          <BaseButton style="bg-orange flex justify-center items-center w-[119px] h-[44px]">
            <p className="text-14 text-white font-sans  font-bold">FILTER</p>
          </BaseButton>
        </div>
      </div>
    </>
  );
};

export default RecentTaskSearch;
