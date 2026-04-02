import { useNavigate } from "react-router-dom";
import CardTable from "@/components/card-components/CardTable";
import Checkbox from "antd/es/checkbox/Checkbox";
import LoanCards from "./components/Tabs/Loans/components/loan-cards";
import PieChartComponent from "@/components/charts/pie-chart";

import SimpleTable from "@/components/simple-table";
import { IoArrowBack } from "react-icons/io5";

function RepaymentHistory() {
  const handleGoBack = () => {
    // navigate("/CreateProfile/addEducations");
    navigate(-1);
  };

  // const handleCheckboxChange = (checked: boolean, record: any) => {
  //   // Do something with the checkbox state
  //   console.log("Checkbox checked:", checked, "Record:", record);
  // };

  const navigate = useNavigate();
  const columns = [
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
      title: "Amount",
      dataIndex: "Amount",
      key: "Amount",
      render: (text: string) => (
        <p className=" text-grey font-sans text-12 font-semibold">{text}</p>
      ),
    },
    {
      title: "Payment Method",
      dataIndex: "Payment Method",
      key: "Payment Method",
    },
    {
      title: "outstanding balance",
      dataIndex: "outstanding balance",
      key: "outstanding balance",
    },
    {
      title: "Payment",
      dataIndex: "Payment",
      key: "Payment",
    },
  ];

  const dataSource: { [key: string]: React.ReactNode }[] = [
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      "Payment Dates": "2/3/2022",
      Amount: "N120,000",
      "Payment Method": "Card-533224567890122",
      "outstanding balance": "N660,000",
      Payment: "Monthly",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      "Payment Dates": "2/3/2022",
      Amount: "N120,000",
      "Payment Method": "Card-533224567890122",
      "outstanding balance": "N660,000",
      Payment: "Monthly",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      "Payment Dates": "2/3/2022",
      Amount: "N120,000",
      "Payment Method": "Card-533224567890122",
      "outstanding balance": "N660,000",
      Payment: "Monthly",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      "Payment Dates": "2/3/2022",
      Amount: "N120,000",
      "Payment Method": "Card-533224567890122",
      "outstanding balance": "N660,000",
      Payment: "Monthly",
    },
  ];

  const columns1 = [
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
      title: "Charge Date",
      dataIndex: "Charge Date",
      key: "Charge Date",
    },
    {
      title: "Charge Type",
      dataIndex: "Charge Type",
      key: "Charge Type",
    },
    {
      title: "Charge Amount",
      dataIndex: "Charge Amount",
      key: "Charge Amount",
    },
    {
      title: "Charge Status",
      dataIndex: "Charge Status",
      key: "Charge Status",
    },
    {
      title: "Payment",
      dataIndex: "Payment",
      key: "Payment",
    },
  ];

  const dataSource1: { [key: string]: React.ReactNode }[] = [
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      "Charge Date": "2/3/2022",
      "Charge Type": "Extention fee",
      "Charge Amount": "N100",
      "Charge Status": "paid",
      Payment: "Principal",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "2",
      "Charge Date": "2/3/2022",
      "Charge Type": "Extention fee",
      "Charge Amount": "N100",
      "Charge Status": "paid",
      Payment: "Principal",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "3",
      "Charge Date": "2/3/2022",
      "Charge Type": "Extention fee",
      "Charge Amount": "N100",
      "Charge Status": "paid",
      Payment: "Principal",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "3",
      "Charge Date": "2/3/2022",
      "Charge Type": "Extention fee",
      "Charge Amount": "N100",
      "Charge Status": "paid",
      Payment: "Principal",
    },
  ];

  const rowData = [
    {
      "Loan Disbursment Date": "02/09/2022",
      "Loan Duration": " 25 years ",
      "Interest Rate": "100%",
      "Repayment Amount per month": "N120,000 ",
    },
  ];
  const rowData2 = [
    {
      "Repayment per Month": "6th",
      "Repayment Status": "Delinquent",
      "Last Payment Fee": "1% of due Loan",
      "Loan Status": "Active",
    },
  ];

  return (
    <div className="  px-20">
      <div className=" w-64 flex items-center justify-start mt-10 py-3 space-x-2 ">
        <div className=" " onClick={handleGoBack}>
          <IoArrowBack className=" w-[35px] h-7" />
        </div>
        <p>Hilary Dauda</p>
      </div>
      <section className="mt-10 ">
        <div className=" flex flex-wrap gap-x-20 gap-y-10 ">
          <LoanCards style="  w-[300px] bg-[#E9F4FE] px-5 space-y-1 h-[95px]">
            <p className=" font-sans font-medium text-14 text-black">
              Loan Taken
            </p>
            <p className=" font-sans font-medium text-16 text-[#2196f3]">
              N500,000
            </p>
          </LoanCards>
          <LoanCards style="  w-[300px] bg-[#EDF7ED]  px-5 space-y-1 h-[95px]">
            <p className=" font-sans font-medium text-14 text-black">
              Amount Paid
            </p>
            <p className=" font-sans font-medium text-16 text-[#4CAF50]">
              N200,000
            </p>
          </LoanCards>
          <LoanCards style="  w-[300px] bg-[#FEECEB]  px-5 space-y-1  h-[95px]">
            <p className=" font-sans font-medium text-14 text-black">Overdue</p>
            <p className=" font-sans font-medium text-16 text-[#F44336]">
              N500,000
            </p>
          </LoanCards>
          <LoanCards style="  w-[300px] bg-[#F2E7FE]  px-5 space-y-1 h-[95px]">
            <p className=" font-sans font-medium text-14 text-black">
              Repayment Amount
            </p>
            <p className=" font-sans font-medium text-16 text-[#7F39FB]">
              N500,000
            </p>
          </LoanCards>
          <LoanCards style="  w-[300px] bg-[#C8FFF4]  px-5 space-y-1 h-[95px]">
            <p className=" font-sans font-medium text-14 text-black">
              Loan Balance
            </p>
            <p className=" font-sans font-medium text-16 text-[#00B3A6]">
              N500,000
            </p>
          </LoanCards>

          <LoanCards style="  w-[300px] bg-[#7F39FB] flex items-center justify-between px-3 h-[95px] ">
            <div className="relative bottom-12 right-5 ">
              <div className="absolute">
                <PieChartComponent
                  width={100}
                  height={100}
                  innerRadius={17}
                  outerRadius={20}
                  disbursed=" #F2F2F1"
                  awaiting="#FF660A"
                  caption="60%"
                  // total="35,000,000"
                  fillColor="#FFFFFF"
                  fontSize="12px"
                />
              </div>
            </div>
            <div className=" font-sans  flex flex-col items-center justify-center text-14 text-white font-light leading-4  ">
              <p>Average</p>
              <p>Default Rate</p>
            </div>
          </LoanCards>
        </div>
      </section>
      <section className=" mt-9">
        <SimpleTable data={rowData} headerColor="#F5F5F5" position={120} />
        <SimpleTable data={rowData2} headerColor="#E9F4FE" position={120} />
      </section>
      <section>
        <CardTable
          title="Repayment History Breakdown "
          columns={columns}
          data={dataSource}
        />
      </section>
      <section>
        <CardTable
          title="Loan Charges History "
          columns={columns1}
          data={dataSource1}
        />
      </section>
    </div>
  );
}

export default RepaymentHistory;
