import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type DottedContainerProps = {
  children: ReactNode;
  style?: string;
};

const DottedContainer = ({ children, style }: DottedContainerProps) => {
  return (
    <div
      className={twMerge(
        `   h-auto p-[10px] border-dashed  border-[0.5px]  border-[#969DA4] `,
        style
      )}
    >
      {children}
    </div>
  );
};

export default DottedContainer;
