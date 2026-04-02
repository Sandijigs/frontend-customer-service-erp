import sortIcon from "@assets/icons/Sort.svg";
import { ReactNode } from "react";

type EmptyTableProps = {
  headers: string[];
  children: ReactNode;
};

const EmptyTable = ({ headers, children }: EmptyTableProps) => {
  return (
    <>
      <div className="w-auto bg-[#f2fffe] h-[44px] p-2 items-center justify-between flex">
        <input type="checkbox" />
        {headers.map((header) => (
          <div className="w-auto p-2 flex gap-[10px]">
            <p className="text-12 font-bold text-grey">{header}</p>
            <img src={sortIcon} />
          </div>
        ))}
      </div>
      {children}
    </>
  );
};

export default EmptyTable;
