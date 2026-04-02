import { useState } from "react";
import FilterSection from "@/components/filter-section";
import UserEnquirySection from "@/components/user-enquiry-section";
import LoanStatCard from "./components/loan-stat-card";
import loanCardIcon1 from "@assets/icons/loan-card-icon-1.svg";
import loanCardIcon2 from "@assets/icons/loan-card-icon-2.svg";
import loanCardIcon3 from "@assets/icons/loan-card-icon-3.svg";
import loanCardIcon4 from "@assets/icons/loan-card-icon-4.svg";
import loanCardIcon5 from "@assets/icons/loan-card-icon-5.svg";
import loanCardIcon6 from "@assets/icons/loan-card-icon-6.svg";
import loanCardIcon7 from "@assets/icons/loan-card-icon-7.svg";
import loanCardIcon8 from "@assets/icons/loan-card-icon-8.svg";
import loanCardIcon9 from "@assets/icons/loan-card-icon-9.svg";
import PieChartComponent from "@/components/charts/pie-chart";
import Container from "../../components/container";
import BaseXYAreaOnlyChart from "@/components/charts/baseXYAreaOnlyChart";
import Tab from "@/components/tabs";
import type { TabsProps } from "antd";
import InstantLoanTab from "./components/instant-loan-tab";
import BnplTab from "./components/bnpl-tab";
import LoanDetails from "./components/loan-details";

import UserKYCDetails from "../home/components/user-kyc-details";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
const items: TabsProps["items"] = [
  {
    key: "1",
    label: "Overview",
    children: "",
  },
  {
    key: "2",
    label: "Instant Loans",
    children: <InstantLoanTab />,
  },
  {
    key: "3",
    label: "BNPL",
    children: <BnplTab />,
  },
];

const Loans = () => {
  const onChange = (key: string) => {
    console.log(key);
  };
  const [loadUser, setLoadUser] = useState(false);
  const openUserDetails = () => {
    setLoadUser(true);
  };
  const [showDetails, setShowDetails] = useState(false);
  const toggleShowDetails = () => {
    setShowDetails(!showDetails);
  };
  return (
    <div className="w-full  px-6">
      <FilterSection />
      {/* <div className="flex flex-wrap gap-x-5 gap-y-[20px] mt-[20px] "> */}
      <div className="flex flex-wrap gap-y-5  w-full justify-between mt-10">
        <LoanStatCard
          title="All Loans"
          increment="100.9M"
          icon={loanCardIcon1}
          amount={10000000}
        />
        <LoanStatCard
          title="Active Loans"
          increment="100.9M"
          icon={loanCardIcon2}
          amount={10000000}
        />
        <LoanStatCard
          title="Disbursed Loans"
          increment="100.9M"
          icon={loanCardIcon3}
          amount={10000000}
        />
        <LoanStatCard
          title="Due Loans"
          increment="100.9M"
          icon={loanCardIcon4}
          amount={10000000}
        />
        <LoanStatCard
          title="Paid Loans"
          increment="100.9M"
          icon={loanCardIcon5}
          amount={10000000}
        />
        <LoanStatCard
          title="Eligible Users"
          increment="100.9M"
          icon={loanCardIcon6}
          amount={10000000}
        />
        <LoanStatCard
          title="Total Topups"
          increment="100.9M"
          icon={loanCardIcon7}
          amount={10000000}
        />
        <LoanStatCard
          title="Total Extensions"
          increment="100.9M"
          icon={loanCardIcon8}
          amount={10000000}
        />
        <LoanStatCard
          title="Total Liquidations"
          increment="100.9M"
          icon={loanCardIcon9}
          amount={10000000}
        />

        <Container style="items-center  space-x-32 px-3 w-[32%]  flex h-[112px] bg-[#7F39FB]   ">
          <div className="relative bottom-12 right-18 ">
            <div className="absolute">
              <PieChartComponent
                width={100}
                height={100}
                innerRadius={22}
                outerRadius={32}
                disbursed=" #F2F2F1"
                awaiting="#FF660A"
                caption="60%"
                xPosition={10}
                yPosition={5}
                // total="35,000,000"
                fillColor="#FFFFFF"
                fontSize="12px"
              />
            </div>
          </div>
          <div className=" w-full font-sans  flex flex-col ml-24 text-lg text-white font-light leading-6  ">
            <p>Average</p>
            <p>Default Rate</p>
          </div>
        </Container>
      </div>

      <section className=" mt-10 ">
        <Container style="w-full flex flex-col gap-4 rounded-2xl shadow-chart px-2 py-8 bg-white">
          <h3 className="ml-6 font-semibold font-sans">
            KYC completion Rate over Time
          </h3>
          <div className="w-full">
            <BaseXYAreaOnlyChart
              height={380}
              legend="Savings"
              lineColor="cyan"
              areaColor="areaCyan"
              yAxisWidth={28}
            />
          </div>
        </Container>
      </section>
      <Tab items={items} onChange={onChange} />
      <UserEnquirySection onclick={openUserDetails} />
      {loadUser && (
        <div className=" mt-20">
          <UserKYCDetails />
          <div className=" mt-10">
            <div
              className=" w-[290px] h-[40px] border-[1px] border-teal flex items-center justify-center rounded-md  "
              onClick={toggleShowDetails}
            >
              <p className=" text-16 text-teal font-semibold font-sans">
                User Account/KYC Details
              </p>
              {showDetails ? (
                <GoTriangleUp className=" text-teal text-lg" />
              ) : (
                <GoTriangleDown className=" text-teal text-lg" />
              )}
            </div>
          </div>
          {showDetails && (
            <div>
              <LoanDetails />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Loans;
