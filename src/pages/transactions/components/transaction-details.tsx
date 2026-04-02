import CardTable from "@/components/card-components/CardTable";
import Checkbox from "antd/es/checkbox/Checkbox";
import { GoTriangleDown } from "react-icons/go";
const TransactionsDetails = () => {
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
      title: "From",
      dataIndex: "From",
      key: "From",
      render: (text: string) => (
        <p className=" text-grey font-sans text-12 font-semibold">{text}</p>
      ),
    },
    {
      title: "From Account",
      dataIndex: "From Account",
      key: "From Account",
    },
    {
      title: "To",
      dataIndex: "To",
      key: "To",
    },
    {
      title: "To Account",
      dataIndex: "To Account",
      key: "To Account",
    },
    {
      title: "Transaction Type",
      dataIndex: "Transaction Type",
      key: "Transaction Type",
    },
  ];
  const dataSource: { [key: string]: React.ReactNode }[] = [
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      From: "Sam Osho",
      "From Account": "1234567891",
      To: "Merit(Oxygen)",
      "To Account": "1986543217",
      "Transaction Type": "Credit",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      From: "Sam Osho",
      "From Account": "1234567891",
      To: "Merit(Oxygen)",
      "To Account": "1986543217",
      "Transaction Type": "Credit",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      From: "Sam Osho",
      "From Account": "1234567891",
      To: "Merit(Oxygen)",
      "To Account": "1986543217",
      "Transaction Type": "Credit",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      From: "Sam Osho",
      "From Account": "1234567891",
      To: "Merit(Oxygen)",
      "To Account": "1986543217",
      "Transaction Type": "Credit",
    },
  ];

  return (
    <div>
      <section>
        <CardTable
          title="Loan"
          columns={columns}
          data={dataSource}
          buttonText="Export"
          icon={<GoTriangleDown className=" text-teal text-xl" />}
        />
      </section>
    </div>
  );
};

export default TransactionsDetails;
