import { Radio } from "antd";
import { ReactNode } from "react";

type RadioButtonProps = {
  children: ReactNode;
  value: number;
};
const RadioButton = ({ children, value }: RadioButtonProps) => {
  return (
    // <div className="flex">
    <Radio value={value}>{children}</Radio>
    // </div>
  );
};

export default RadioButton;
