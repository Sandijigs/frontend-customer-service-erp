import { TabsProps } from "antd/es/tabs";
import Overview from "./overview";
import FastSave from "./fast-save";
import Withdrawal from "./withdrawal";
import AutoSave from "./auto-save";

import Tab from "@/components/tabs";

const items: TabsProps["items"] = [
  {
    key: "1",
    label: "Overview",
    children: <Overview />,
  },
  {
    key: "2",
    label: "Fast Save",
    children: <FastSave />,
  },
  {
    key: "3",
    label: "Auto Save",
    children: <AutoSave />,
  },
  {
    key: "4",
    label: "Withdrawal",
    children: <Withdrawal />,
  },
];

function InvestmentsBottomTab() {
  const onChange = (key: string) => {
    console.log(key);
  };
  return (
    <div className="w-[100%]">
      <Tab items={items} onChange={onChange} />
    </div>
  );
}

export default InvestmentsBottomTab;
