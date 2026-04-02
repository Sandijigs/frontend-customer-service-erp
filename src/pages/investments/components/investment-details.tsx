import CardTable from "@/components/card-components/CardTable";
import Checkbox from "antd/es/checkbox/Checkbox";
import { GoTriangleDown } from "react-icons/go";
const InvestmentsDetails = () => {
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
      title: "Plan Name",
      dataIndex: "Plan Name",
      key: "Plan Name",
    },
    {
      title: "Initial Amount",
      dataIndex: "Initial Amount",
      key: "Initial Amount",
    },
    {
      title: "Investment Balance",
      dataIndex: "Investment Balance",
      key: "Investment Balance",
    },
    {
      title: "Total Fast Save",
      dataIndex: "Total Fast Save",
      key: "Total Fast Save",
    },
    {
      title: "Auto Save Amount",
      dataIndex: "Auto Save Amount",
      key: "Auto Save Amount",
    },
  ];
  const dataSource: { [key: string]: React.ReactNode }[] = [
    {
      checkbox: <Checkbox />,
      "S/N": "1",

      " Plan Name": "Emergency Kit",
      "Initial Amount": "300,000",
      "Investment Balance": "N10,000",
      "Total Fast Save": "50,000",
      "Auto Save Amount": "100,000",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "1",

      " Plan Name": "Emergency Kit",
      "Initial Amount": "300,000",
      "Investment Balance": "N10,000",
      "Total Fast Save": "50,000",
      "Auto Save Amount": "100,000",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "1",

      " Plan Name": "Emergency Kit",
      "Initial Amount": "300,000",
      "Investment Balance": "N10,000",
      "Total Fast Save": "50,000",
      "Auto Save Amount": "100,000",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      " Plan Name": "Emergency Kit",
      "Initial Amount": "300,000",
      "Investment Balance": "N10,000",
      "Total Fast Save": "50,000",
      "Auto Save Amount": "100,000",
    },
  ];

  return (
    <section className=" w-full ">
      <CardTable
        title="Loan"
        columns={columns}
        data={dataSource}
        buttonText="Export"
        icon={<GoTriangleDown className=" text-teal text-xl" />}
      />
    </section>
  );
};

export default InvestmentsDetails;
