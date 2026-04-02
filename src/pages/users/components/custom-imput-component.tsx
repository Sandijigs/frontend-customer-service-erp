import { ReactNode } from "react";
import BaseInput from "@components/base-components/base-input";
import DateInput from "@/components/formkit/date-input";
type CustomImputComponentProps = {
  label?: string;
  icon?: ReactNode;
  date?: string;
};
const CustomImputComponent = ({
  label,
  icon,
  date,
}: CustomImputComponentProps) => {
  return (
    <div className="flex items-center w-full">
      {date === "date" ? (
        <DateInput label="From" position="left-40" />
      ) : (
        <BaseInput inputLabel={label}>
          <input className={`w-full h-[44px] outline-none px-2 `} />
        </BaseInput>
      )}

      <div className=" w-10 h-11 bg-[#F5F5F5] flex items-center justify-center ">
        {icon}
      </div>
    </div>
  );
};

export default CustomImputComponent;
