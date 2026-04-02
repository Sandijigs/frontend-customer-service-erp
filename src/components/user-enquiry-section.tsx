import BaseButton from "./base-components/base-button";
import Container from "./container";
import SearchInput from "./formkit/search-input";
import DateInput from "./formkit/date-input";
import searchIcon from "@assets/icons/search-icon.svg";
interface UserEnquirySectionProps {
  onclick: () => void;
}

const UserEnquirySection = ({ onclick }: UserEnquirySectionProps) => {
  return (
    <>
      <Container style="mt-[20px]  w-[full] p-5">
        <div>
          <p className=" font-sans text-black font-semibold">User inquiry</p>
        </div>
        <div className=" space-y-6 flex items-center space-x-8  ">
          <SearchInput
            placeholder="1234567890"
            icon={<img src={searchIcon} />}
          />
          <div className="  w-3/4 mb-6 flex pb-6 space-x-4 ">
            <DateInput label="From" position="left-16" />
            <DateInput label="To" position="left-16" />
          </div>
        </div>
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

export default UserEnquirySection;
