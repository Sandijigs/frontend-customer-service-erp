import { ReactNode } from "react";

type BaseInputProps = {
  children: ReactNode;
  inputLabel?: string;
  width?: string;
};

const BaseInput = ({ children, inputLabel }: BaseInputProps) => {
  return (
    <div className="relative w-full  ">
      {inputLabel && (
        <p className="absolute top-[-12px] text-12 text-grey font-bold z-10 bg-white left-[7px]">
          {inputLabel}
        </p>
      )}
      <div className=" rounded-md px-2 border border-grey-200 w-full flex  ">
        {children}
      </div>
    </div>
  );
};

export default BaseInput;
