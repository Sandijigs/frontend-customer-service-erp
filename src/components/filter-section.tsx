import { CaretDownOutlined } from "@ant-design/icons";
import DateInput from "./formkit/date-input";
import BaseButton from "./base-components/base-button";
import { useState } from "react";

const FilterSection = () => {
  const [isPeriodVisible, setIsPeriodVisible] = useState(false);

  const showPeriods = () => {
    setIsPeriodVisible(!isPeriodVisible);
  };
  return (
    <>
      <div className="flex pt-[30px] items-center gap-[21px] ">
        <div
          className="bg-[#fafafa] w-32 h-[46px] p-2 flex items-center gap-[8px]"
          onClick={showPeriods}
        >
          <p className="font-bold text-12 text-black">Last Week</p>
          <CaretDownOutlined />
        </div>

        <div className=" flex gap-2">
          <DateInput label="From" />
          <DateInput label="To" />
        </div>
        <BaseButton style="bg-orange flex justify-center items-center w-[101px] h-[38px]">
          <p className="text-14 text-white">FILTER</p>
        </BaseButton>
      </div>
      {isPeriodVisible && (
        <div className="bg-[#fafafa] w-[100px] ml-[31px] p-[5px]">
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
    </>
  );
};

export default FilterSection;
