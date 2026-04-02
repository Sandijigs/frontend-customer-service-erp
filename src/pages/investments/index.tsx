import FilterSection from "@/components/filter-section";
// import UserEnquirySection from "@/components/user-enquiry-section";
import InvestmentsStatCard from "./components/investments-stat-card";
import investmentCardIcon1 from "@assets/icons/investment-card-icon-1.svg";
import investmentCardIcon2 from "@assets/icons/investment-card-icon-2.svg";
// import Container from "@/components/container";

import { useState } from "react";

import UserEnquirySection from "@/components/user-enquiry-section";
import UserKYCDetails from "../home/components/user-kyc-details";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
import InvestmentsDetails from "./components/investment-details";
import InvestmentsBottomTab from "./components/Tabs/investment-bottom-tab";

const Investments = () => {
  const [loadUser, setLoadUser] = useState(false);
  const openUserDetails = () => {
    setLoadUser(true);
  };
  const [showDetails, setShowDetails] = useState(false);
  const toggleShowDetails = () => {
    setShowDetails(!showDetails);
  };

  return (
    <div className=" w-full px-10">
      <FilterSection />
      <div className="flex  flex-wrap justify-between gap-y-8 mt-[20px]">
        <InvestmentsStatCard
          title="Total Investments"
          increment="68.2M"
          icon={investmentCardIcon1}
          amount={10000000}
        />
        <InvestmentsStatCard
          title="Active Investments "
          increment="48.2M"
          icon={investmentCardIcon2}
          amount={10000000}
        />
        <InvestmentsStatCard
          title="Completed Investments"
          increment="20M"
          icon={investmentCardIcon2}
          amount={10000000}
        />
        <InvestmentsStatCard
          title="Completed Investments"
          increment="20M"
          icon={investmentCardIcon2}
          amount={10000000}
        />
        <InvestmentsStatCard
          title="Completed Investments"
          increment="20M"
          icon={investmentCardIcon2}
          amount={10000000}
        />
        <InvestmentsStatCard
          title="Completed Investments"
          increment="20M"
          icon={investmentCardIcon2}
          amount={10000000}
        />
      </div>

      <InvestmentsBottomTab />

      <UserEnquirySection onclick={openUserDetails} />

      {loadUser && (
        <div className=" mt-20 ">
          <UserKYCDetails />
          <div className=" mt-10">
            <div
              className=" w-[290px] h-[40px] border-[1px] border-teal  flex items-center justify-center rounded-md space-x-3 "
              onClick={toggleShowDetails}
            >
              <p className=" text-16 text-teal font-semibold font-sans">
                User Investment Details
              </p>
              {showDetails ? (
                <GoTriangleUp className=" text-teal text-lg" />
              ) : (
                <GoTriangleDown className=" text-teal text-lg" />
              )}
            </div>
          </div>
          {showDetails && (
            <div className="">
              <InvestmentsDetails />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Investments;
