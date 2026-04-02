import SimpleTable from "@/components/simple-table";
import CardTable from "@/components/card-components/CardTable";
import Checkbox from "antd/es/checkbox/Checkbox";
const LoanDetails = () => {
  const rowData = [
    {
      "Pending Status": "No",
      "Last Salary Amount": "N200,000",
      "Last Salary Date ": "11/12/2022",
      "AVG 12 Months Salary": "N140,000 ",
      EMI: "0.000 ",
      "Liabilty Limit": "N100,000 ",
    },
  ];
  const rowData2 = [
    {
      "Bureau Eligibilty": "NO",
      "Card Eligibilty": "Yes",
      "Data Service Eligibilty": "Yes",
      "Overall Eligibilty": "yes",
      "Utilized AMT": "0.00",
      "Eligibilty AMT Limit": "N50,000",
    },
  ];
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

  return (
    <div>
      <section className=" mt-9">
        <SimpleTable data={rowData} headerColor="#F5F5F5" position={80} />
        <SimpleTable data={rowData2} headerColor="#E9F4FE" position={100} />
      </section>
      <section>
        <CardTable
          title="Loan"
          columns={columns}
          data={dataSource}
          buttonText="Export"
        />
      </section>
    </div>
  );
};

export default LoanDetails;
