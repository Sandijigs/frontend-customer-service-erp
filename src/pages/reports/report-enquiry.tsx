import BaseButton from "@components/base-components/base-button";
import Container from "@components/container";
import SearchInput from "@components/formkit/search-input";
import DateInput from "@components/formkit/date-input";
// import searchIcon from "@assets/icons/search-icon.svg";
import { GoTriangleDown } from "react-icons/go";
interface ReportEnquirySectionProps {
  onclick: () => void;
  selectClick: () => void;
  isPeriodVisible?: boolean;
}

const ReportEnquirySection = ({
  onclick,
  selectClick,
  isPeriodVisible,
}: ReportEnquirySectionProps) => {
  return (
    <>
      <Container style="mt-[20px]  w-full p-5">
        <div>
          <p className=" font-sans text-black font-semibold">Report</p>
        </div>
        <div className=" space-y-6 flex items-center space-x-8 mb-4 ">
          <SearchInput
            style="w-[1/3]"
            placeholder="Select Report"
            dropdownIcon={<GoTriangleDown />}
            onclick={selectClick}
            left="left-[72%]"
          />
          <div className="  w-2/3 mb-6 flex pb-6 space-x-4 ">
            <DateInput position="left-12" label="From" />
            <DateInput position="left-12" label="To" />
          </div>
        </div>
        {isPeriodVisible && (
          <div className="bg-[#F2FFFE] w-[250px] ml-[31px] p-[5px] mb-5">
            <ul>
              <ul>
                <li className=" text-12 p-2 font-bold text-black">
                  Account Reports
                </li>
                <li className=" text-12 p-2 font-bold text-black">
                  Loan Performance Report
                </li>
                <li className=" text-12 p-2 font-bold text-black">
                  Transaction Reports
                </li>
                <li className=" text-12 p-2 font-bold text-black">
                  Customer Satisfactio report
                </li>
              </ul>
            </ul>
          </div>
        )}
        <BaseButton
          // style={`${
          //   disabled ? "bg-gray-400" : "bg-[#2BD9C7]"
          // } flex justify-center items-center w-full h-[44px]`}
          // disabled={disabled}
          onclick={onclick}
          style={` bg-[#2BD9C7] flex justify-center items-center w-[425px] h-[40px]`}
        >
          <p className=" font-sans font-semibold text-14 text-white text-lg">
            Proceed
          </p>
        </BaseButton>
      </Container>
    </>
  );
};

export default ReportEnquirySection;
