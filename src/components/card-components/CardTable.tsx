/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactNode } from "react";
import Container from "../container";
import RecentTaskSearch from "./recent-task-search";
import DataTable from "../table";

interface CardTableType {
  title: string;
  columns: { title: any; dataIndex: string; key: string }[];
  data: { [key: string]: React.ReactNode }[]; // Updated type for ReactNode
  buttonText?: string;
  icon?: ReactNode;
}

const CardTable = ({
  title,
  columns,
  data,
  buttonText,
  icon,
}: CardTableType) => {
  return (
    <div className=" mt-10">
      <Container style=" max-w-[100%]">
        <div className="flex justify-between px-5 pt-3 ">
          <p className="text-14 text-black font-medium"> {title}</p>

          {buttonText ? (
            <div className=" w-[119px] h-10 border-[1px] border-[#2BD9C7] rounded-md flex items-center justify-center  space-x-2 ">
              <p className=" text-sm  font-bold font-sans leading-loose  text-[#2BD9C7] ">
                {buttonText}
              </p>
              {icon}
            </div>
          ) : (
            <div className=" w-[119px] h-10 border-[1px] border-[#2BD9C7] rounded-md flex items-center justify-center  ">
              <p className=" text-sm font-sans leading-loose font-medium text-[#2BD9C7] ">
                VIEW ALL
              </p>
            </div>
          )}
        </div>
        <div className=" px-5">
          <RecentTaskSearch />
        </div>
        <div>
          <DataTable data={data} columns={columns} />
        </div>
      </Container>
    </div>
  );
};

export default CardTable;
