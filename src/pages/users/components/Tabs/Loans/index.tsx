import LoanCards from "./components/loan-cards";
import PieChartComponent from "@/components/charts/pie-chart";

import SimpleTable from "@/components/simple-table";
import { Checkbox } from "antd";

import CardTable from "@/components/card-components/CardTable";
import Container from "@/components/container";
import HistoryCard from "@/components/card-components/history-card";

const Loans = () => {
  const dataSource1: { [key: string]: string }[] = [
    {
      "Pending Status": "NO",
      "Last Salary Amount": "N200,000",
      "Last Salary date": "1/10/2022",
      "AVG 12 Month Salary": "140,000",
      EMI: "N0.00",
      "Liability Limit": "100,000",
    },
  ];
  const dataSource2: { [key: string]: string }[] = [
    {
      "Bureau Eligibilty": "No",
      "Card Eligibilty": "Yes",
      "Debit Service Eligibilty": "N100,000",
      "Overall Eligibilty": "N50,000",
      "utilized AMT": "N0.000",
      "Eligibility AMT Limit": "N50,000",
    },
  ];

  const loanColumns = [
    {
      title: <Checkbox />,
      dataIndex: "checkbox",
      key: "checkbox",
      render: () => <Checkbox />,
    },
    {
      title: "S/N",
      dataIndex: "S/N",
      key: "S/N",
    },
    {
      title: "Amount Taken",
      dataIndex: "Amount Taken",
      key: "Amount Taken",
      render: (text: string) => (
        <p className=" text-grey font-sans text-12 font-semibold">{text}</p>
      ),
    },
    {
      title: "Tenor",
      dataIndex: "Tenor",
      key: "Tenor",
    },
    {
      title: "Interest Amount",
      dataIndex: "Interest Amount",
      key: "Interest Amount",
    },
    {
      title: "Repayment Amount ",
      dataIndex: "Repayment Amount",
      key: "Repayment Amount",
    },
    {
      title: " Amount Paid ",
      dataIndex: " Amount Paid",
      key: " Amount Paid",
    },
  ];

  const loansDataSource: { [key: string]: React.ReactNode }[] = [
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      "Amount Taken": "N500,000",
      Tenor: "$ Months",
      "Interest Amount": "N50,000",
      "Repayment Amount": "N100,000",
      " Amount Paid": "N10,000",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      "Amount Taken": "N500,000",
      Tenor: "$ Months",
      "Interest Amount": "N50,000",
      "Repayment Amount": "N100,000",
      " Amount Paid": "N10,000",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      "Amount Taken": "N500,000",
      Tenor: "$ Months",
      "Interest Amount": "N50,000",
      "Repayment Amount": "N100,000",
      " Amount Paid": "N10,000",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      "Amount Taken": "N500,000",
      Tenor: "$ Months",
      "Interest Amount": "N50,000",
      "Repayment Amount": "N100,000",
      " Amount Paid": "N10,000",
    },
  ];

  const HistoryData = [
    {
      "S/N": "2345678188",
      time: "12/4/2022 8:20PM",
      amount: "N20000",
      title: "Instant Loan Repayment",
    },
    {
      "S/N": "2345678188",
      time: "12/4/2022 8:20PM",
      amount: "N20000",
      title: "Instant Loan Repayment",
    },
    {
      "S/N": "2345678188",
      time: "12/4/2022 8:20PM",
      amount: "N20000",
      title: "Instant Loan Repayment",
    },
  ];

  return (
    <div>
      <div className=" flex justify-between mt-8">
        <LoanCards style=" w-[19%] bg-[#E9F4FE] px-5 space-y-4 h-[100px]">
          <p className=" font-sans font-medium text-14 text-black">
            Loan Taken
          </p>
          <p className=" font-sans font-medium text-16 text-[#2196f3]">
            N500,000
          </p>
        </LoanCards>
        <LoanCards style=" w-[19%] bg-[#EDF7ED]  px-5 space-y-3 h-[100px]">
          <p className=" font-sans font-medium text-14 text-black">
            Amount Paid
          </p>
          <p className=" font-sans font-medium text-16 text-[#4CAF50] ">
            N200,000
          </p>
        </LoanCards>
        <LoanCards style=" w-[19%] bg-[#FFF5E5]  px-5 space-y-3 h-[100px]">
          <p className=" font-sans font-medium text-14 text-black">
            Active Loan
          </p>
          <p className=" font-sans font-medium text-16 text-[#FF9800]">
            N500,000
          </p>
          <div className=" w-full  flex justify-end">
            <p className=" font-sans font-medium text-[10px] text-black ">
              Active Loan:2
            </p>
          </div>
        </LoanCards>
        <LoanCards style=" w-[19%] bg-[#FEECEB]  px-5 space-y-3 h-[100px]">
          <p className=" font-sans font-medium text-14 text-black">Overdue</p>
          <p className=" font-sans font-medium text-16 text-[#F44336]">
            N500,000
          </p>
        </LoanCards>
        <LoanCards style=" w-[19%] bg-[#7F39FB] flex items-center justify-between px-3 h-[100px]  ">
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
        </LoanCards>
      </div>
      <section className=" mt-10">
        <div className=" ">
          <div className=" w-[218px] h-[40px] border-[0.5px] border-teal rounded-[4px] flex items-center justify-center">
            <p className=" font-sans font-bold text-teal text-14">
              Close Lending criteria
            </p>
          </div>
          <div className=" mt-5">
            <SimpleTable
              data={dataSource1}
              headerColor="#F5F5F5"
              position={80}
            />
            <SimpleTable
              data={dataSource2}
              headerColor="#E9F4FE"
              position={100}
            />
          </div>
        </div>
        <CardTable
          title="Loans "
          columns={loanColumns}
          data={loansDataSource}
        />
      </section>
      <section className=" mt-10">
        <div className=" flex justify-between px-5 py-5">
          <p className=" font-sans font-bold text-14 text-black">
            Repayment History Breakdown
          </p>
          <p className=" font-sans font-bold text-14 text-orange">View All</p>
        </div>
        <Container style="bg-[#FFFFF] p-5 space-y-6 border-b-[1px] border-b-[#F5F5F5]  ">
          {HistoryData.map((item, i) => {
            return (
              <HistoryCard
                title={item.title}
                time={item.time}
                amount={item.amount}
                no={item["S/N"]}
                key={i}
              />
            );
          })}
        </Container>
      </section>
    </div>
  );
};

export default Loans;
