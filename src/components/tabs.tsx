import { Tabs } from "antd";

type TabProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  items: any;
  onChange: (key: string) => void;
};

const Tab = ({ items, onChange }: TabProps) => {
  return (
    <div className="my-[20px]  w-[100%] ">
      <Tabs
        defaultActiveKey="1"
        items={items}
        onChange={onChange}
        indicator={{ size: (origin) => origin, align: "start" }}
        size="large"
        tabBarGutter={200}
      />
    </div>
  );
};

export default Tab;
