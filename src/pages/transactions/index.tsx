import { useState } from "react";
import Container from "@/components/container";

import transactionIcon1 from "@assets/icons/transaction-icon-1.svg";
import transactionIcon2 from "@assets/icons/transaction-icon-2.svg";
import transactionIcon3 from "@assets/icons/transaction-icon-3.svg";
import transactionIcon4 from "@assets/icons/transaction-icon-4.svg";
import transactionIcon5 from "@assets/icons/transaction-icon-5.svg";
import transactionIcon6 from "@assets/icons/transaction-icon-6.svg";

import AmountCard from "./components/amount-card";
import FilterSection from "@/components/filter-section";
import UserEnquirySection from "@/components/user-enquiry-section";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
import TransactionsDetails from "./components/transaction-details";
import UserKYCDetails from "../home/components/user-kyc-details";
import TwoLineChart from "@/components/charts/two-line-chart";
import DoubleCirle from "@/components/charts/double-circle-charts";

// const columns = [
//   {
//     title: "Name",
//     dataIndex: "name",
//     key: "name",
//   },
//   {
//     title: "Age",
//     dataIndex: "age",
//     key: "age",
//   },
//   {
//     title: "Address",
//     dataIndex: "address",
//     key: "address",
//   },
// ];

// const dataSource: { [key: string]: string }[] = [];

const Transactions = () => {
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
        <AmountCard
          title="Transactions"
          increment="40k"
          icon={transactionIcon1}
          amount={10000000}
        />
        <AmountCard
          title="Total Inflows"
          increment="3k"
          icon={transactionIcon2}
          amount={10000000}
        />
        <AmountCard
          title="Total Outflows"
          increment="23k"
          icon={transactionIcon3}
          amount={10000000}
        />
        <AmountCard
          title="Successful"
          increment="10k"
          icon={transactionIcon4}
          amount={10000000}
        />
        <AmountCard
          title="Pending"
          increment="2k"
          icon={transactionIcon5}
          amount={10000000}
        />
        <AmountCard
          title="Failed"
          increment="4k"
          icon={transactionIcon6}
          amount={10000000}
        />
      </div>

      <div className="flex w-full  mt-[20px] gap-x-5  ">
        <Container style={`w-[70%] px-10`}>
          <div className=" flex  gap-5 mx-4 my-10">
            <div className=" w-36 h-10 border-[1px] border-orange  p-2 rounded- flex items-center justify-center rounded-md ">
              <p className="text-14 font-medium text-orange font-sans">
                Generate Report
              </p>
            </div>
            <div className=" flex gap-3 text-[#7398B3] text-16 font-sans font-bold">
              <div className=" flex gap-2 items-center  justify-center">
                <p>Total Credit</p>
                <div className=" w-2 h-2 bg-red-500 rounded-full" />
              </div>
              <div className=" flex gap-2 items-center  justify-center">
                <p>Total debit</p>
                <div className=" w-2 h-2  bg-purple-900 rounded-full" />
              </div>
            </div>
          </div>
          <div className="">
            <TwoLineChart
              height={350}
              lineOneColor="red"
              lineTwoColor="purple"
              // areaLineColor="white"
              legendOne="Loans"
              legendTwo="Savings"
            />
          </div>
        </Container>
        <Container style={`w-[30%] pt-10 px-8`}>
          <div className="w-full flex flex-col gap-4 rounded-lg shadow-chart px-8  bg-white">
            <div className="text-[#000000] text-16 font-sans font-bold mb-10">
              Transactions Today
            </div>
            <div className="w-full flex item center justify-center ">
              <DoubleCirle width={250} height={250} />
            </div>
            <div className="flex gap-5 mt-10">
              <div className=" flex gap-1 items-center  ">
                <div className=" w-5 h-5  bg-[#4A3AFF] rounded-full" />
                <p>Inflow</p>
              </div>
              <div className=" flex gap-1 items-center">
                <div className=" w-5 h-5  bg-[#C893FD] rounded-full" />
                <p>Outflow</p>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <UserEnquirySection onclick={openUserDetails} />
      {loadUser && (
        <div className=" mt-20 px-7">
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
            <div>
              <TransactionsDetails />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Transactions;
