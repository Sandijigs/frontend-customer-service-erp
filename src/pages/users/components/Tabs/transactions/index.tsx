import TransactionsCards from "./components/transactions-card";
import moneyIcon from "@assets/icons/money-icon.svg";
import transactionsIcon from "@assets/icons/transactionIcon.svg";
import CardTable from "@/components/card-components/CardTable";
import { Checkbox } from "antd";

const Transactions = () => {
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
    },
    {
      title: "From Acount",
      dataIndex: "From Acount",
      key: "From Acount",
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
      "From Acount": "1234567891",
      To: "Merit (Oxygen)",
      "To Account": "0123456789",
      "Transaction Type": "Credit",
    },
    {
      "S/N": "1",
      From: "Sam Osho",
      "From Acount": "1234567891",
      To: "Merit (Oxygen)",
      "To Account": "0123456789",
      "Transaction Type": "Credit",
    },
    {
      "S/N": "1",
      From: "Sam Osho",
      "From Acount": "1234567891",
      To: "Merit (Oxygen)",
      "To Account": "0123456789",
      "Transaction Type": "Credit",
    },
    {
      "S/N": "1",
      From: "Sam Osho",
      "From Acount": "1234567891",
      To: "Merit (Oxygen)",
      "To Account": "0123456789",
      "Transaction Type": "Credit",
    },
  ];
  return (
    <div>
      <section>
        <div className=" flex justify-between ">
          <TransactionsCards
            title="Total Transactions"
            icon={transactionsIcon}
            subtitle="active plans"
            amount="N100,000"
            num="3"
            icon2={moneyIcon}
            color="#E9F4FE"
          />
          <TransactionsCards
            title="Total Credit"
            icon={transactionsIcon}
            subtitle="active plans"
            amount="N100,000"
            num="3"
            icon2={moneyIcon}
            color="#EDF7ED"
          />
          <TransactionsCards
            title="Total Credit"
            icon={transactionsIcon}
            subtitle="active plans"
            amount="N100,000"
            num="3"
            icon2={moneyIcon}
            color="#FEECEB"
          />
        </div>
      </section>
      <section>
        <CardTable title="Recent Task " columns={columns} data={dataSource} />
      </section>
    </div>
  );
};

export default Transactions;
