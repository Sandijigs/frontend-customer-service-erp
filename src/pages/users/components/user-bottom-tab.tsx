import { TabsProps } from "antd/es/tabs";
import UserAccountKyc from "./Tabs/user-account-kyc";
import Loans from "./Tabs/Loans";
import Investments from "./Tabs/investments";
import Transactions from "./Tabs/transactions";
import Ussd from "./Tabs/ussd";
import Tab from "@/components/tabs";

const items: TabsProps["items"] = [
  {
    key: "1",
    label: "User Account/KYC",
    children: <UserAccountKyc />,
  },
  {
    key: "2",
    label: "Loans",
    children: <Loans />,
  },
  {
    key: "3",
    label: "Investments",
    children: <Investments />,
  },
  {
    key: "4",
    label: "Transaction",
    children: <Transactions />,
  },
  {
    key: "5",
    label: "USSD",
    children: <Ussd />,
  },
];

function UserBottomTab() {
  const onChange = (key: string) => {
    console.log(key);
  };
  return (
    <div className="w-[100%]">
      <Tab items={items} onChange={onChange} />
    </div>
  );
}

export default UserBottomTab;
