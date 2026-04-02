import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type ContainerProps = {
  children: ReactNode;
  style?: string;
};

const Container = ({ children, style }: ContainerProps) => {
  return (
    <div
      className={twMerge(
        `shadow-md rounded-lg  h-auto p-[10px] border-[0.5px] `,
        style
      )}
    >
      {children}
    </div>
  );
};

export default Container;
