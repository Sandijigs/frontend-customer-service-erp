import Container from "@/components/container";
import HistoryCard from "@/components/card-components/history-card";
import wallet from "@assets/icons/wallet-money.svg";

import { Tabs } from "antd";
import type { TabsProps } from "antd";

const onChange = (key: string) => {
  console.log(key);
};

const HistoryData = [
  {
    "S/N": "2345678188",
    time: "12/4/2022 8:20PM",
    amount: "N20000",
    title: "Deposit to flexi Investments",
  },
  {
    "S/N": "2345678188",
    time: "12/4/2022 8:20PM",
    amount: "N20000",
    title: "Withdraw fro Generator target Plan",
  },
  {
    "S/N": "2345678188",
    time: "12/4/2022 8:20PM",
    amount: "N20000",
    title: "Deposit to house fixed  Investments",
  },
];

const TabComponent = () => {
  return (
    <div className=" space-y-5">
      {HistoryData.map((item, i) => {
        return (
          <HistoryCard
            title={item.title}
            time={item.time}
            amount={item.amount}
            no={item["S/N"]}
            key={i}
            icon={wallet}
          />
        );
      })}
    </div>
  );
};

const items: TabsProps["items"] = [
  {
    key: "1",
    label: "All",
    children: <TabComponent />,
  },
  {
    key: "2",
    label: "Inflow",
    children: <TabComponent />,
  },
  {
    key: "3",
    label: "OutFlow",
    children: <TabComponent />,
  },
];

function InvestmentHistory() {
  return (
    <section className=" mt-10">
      <div className=" flex justify-between px-5 py-5">
        <p className=" font-sans font-bold text-14 text-black">
          Investment History
        </p>
        <p className=" font-sans font-bold text-14 text-orange">View All</p>
      </div>
      <Container style="bg-[#FFFFF] p-5 space-y-6 border-b-[1px] border-b-[#F5F5F5]  ">
        <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
      </Container>
    </section>
  );
}

export default InvestmentHistory;
