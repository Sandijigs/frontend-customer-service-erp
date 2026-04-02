import Container from "@/components/container";
import SearchInput from "@/components/formkit/search-input";
import DateInput from "@/components/formkit/date-input";
import BaseButton from "@/components/base-components/base-button";
import searchIcon from "@assets/icons/search-icon.svg";
const UserInquiry = () => {
  return (
    <Container style=" w-1/2 bg-[#FFFF] rounded-lg px-4 ">
      <div className=" ">
        <p className=" text-14 font-semibold  text-black py-3 ">User Inquiry</p>
        <div className=" space-y-6">
          <SearchInput
            style="w-[100%]"
            placeholder="Search by  Name, Account Number, User ID,"
            icon={<img src={searchIcon} />}
          />
          <div className=" w-full flex  space-x-2 ">
            <DateInput label="From" position="left-28" />
            <DateInput label="To" position="left-28" />
          </div>
        </div>
      </div>
      <div className=" flex  justify-center mt-[30px] mb-5">
        <BaseButton style="bg-teal flex justify-center items-center w-full h-[45px]">
          <p className="text-14 text-white font-bold">PROCEED</p>
        </BaseButton>
      </div>
    </Container>
  );
};

export default UserInquiry;
