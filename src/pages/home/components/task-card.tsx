import { ReactElement } from "react";
import Container from "@/components/container";

type TaskCardProps = {
  title?: string;
  amount?: string;
  iconbackground?: string;
  icon: ReactElement<React.SVGProps<SVGSVGElement>>; // Change this line
};

const TaskCard = ({ title, amount, iconbackground, icon }: TaskCardProps) => {
  return (
    <Container style=" w-[31.95%] h-[115px] bg-[#FFFF]  ">
      <div>
        <p className=" text-xl font-medium    text-black font-sans ">{title}</p>
      </div>
      <div className="flex  justify-between mt-7  ">
        <p className="text-xl font-medium text-grey font-sans">{amount}</p>

        <div
          className={`w-9 h-9 ${iconbackground} flex items-center justify-center rounded-md`}
        >
          {/* <p className=" text-sm">icon</p> */}
          {icon}
        </div>
      </div>
    </Container>
  );
};

export default TaskCard;
