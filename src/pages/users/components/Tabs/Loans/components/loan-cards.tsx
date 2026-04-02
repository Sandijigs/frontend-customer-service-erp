import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type LoanCardsProps = {
  children: ReactNode;
  style?: string;
};

const LoanCards = ({ children, style }: LoanCardsProps) => {
  return (
    <div
      className={twMerge(
        `shadow-md rounded-md    p-[10px] border-[0.5px] `,
        style
      )}
    >
      {children}
    </div>
  );
};

export default LoanCards;
