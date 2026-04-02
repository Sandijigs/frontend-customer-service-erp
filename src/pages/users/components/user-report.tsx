import { useState } from "react";
import Container from "@/components/container";
import SearchInput from "@/components/formkit/search-input";
import DateInput from "@/components/formkit/date-input";
import BaseButton from "@/components/base-components/base-button";
import { FaCaretDown } from "react-icons/fa";
const UserReport = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };
  return (
    <>
      <Container style=" w-1/2 bg-[#FFFF] rounded-lg px-4">
        <div className=" ">
          <p className=" text-14 font-semibold  text-black py-4 font-sans ">
            Generate User Report
          </p>
          <div className=" space-y-6">
            <SearchInput
              style="w-[512px]"
              placeholder="Select Report"
              label="Report Type"
              dropdownIcon={<FaCaretDown onClick={toggleDropdown} />}
            />

            {showDropdown && (
              <div className="bg-[#F3FFFE] w-full ml-[31px] p-[5px]">
                <ul>
                  <li className=" text-12 p-2 font-sans font-medium text-black">
                    Active Users
                  </li>
                  <li className=" text-12 p-2 font-sans font-medium text-black">
                    Inactive Users
                  </li>
                  <li className=" text-12 p-2 font-sans font-medium text-black">
                    All Users
                  </li>
                  <li className=" text-12 p-2 font-sans font-medium text-black">
                    Tier 1 Accounts
                  </li>
                  <li className=" text-12 p-2 font-sans font-medium text-black">
                    Tier 2 Accounts
                  </li>
                  <li className=" text-12 p-2 font-sans font-medium text-black">
                    Tier 3 Accounts
                  </li>
                  <li className=" text-12 p-2 font-sans font-medium text-black">
                    Personal Account
                  </li>
                  <li className=" text-12 p-2 font-sans font-medium text-black">
                    Business Account
                  </li>
                </ul>
              </div>
            )}
            <div className=" w-full flex  space-x-2 ">
              <DateInput label="From" position="left-28" />
              <DateInput label="To" position="left-28" />
            </div>
          </div>
        </div>
        <div className=" flex  justify-center mt-[30px] mb-5">
          <BaseButton style="bg-teal flex justify-center items-center w-full h-[45px]">
            <p className="text-14 text-white font-bold font-sans">PROCEED</p>
          </BaseButton>
        </div>
      </Container>
    </>
  );
};

export default UserReport;
