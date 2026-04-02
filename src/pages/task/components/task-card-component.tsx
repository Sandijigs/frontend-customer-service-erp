import { ReactElement } from "react";
import Container from "@/components/container";

type TaskCardComponentProps = {
  title?: string;
  amount?: string;
  background?: string;
  icon: ReactElement<React.SVGProps<SVGSVGElement>>;
  width?: string;
};

const TaskCardComponent = ({
  title,
  amount,
  background,
  icon,
}: TaskCardComponentProps) => {
  return (
    <Container style={`w-[49%] h-[115px] bg-[#FFFF] bg-[${background}]`}>
      <div>
        <p className=" text-xl font-medium    text-black font-sans ">{title}</p>
      </div>
      <div className="flex  justify-between mt-7 ">
        <p className="text-xl font-medium text-grey font-sans">{amount}</p>

        <div className={`w-9 h-9  flex items-center justify-center rounded-md`}>
          {/* <p className=" text-sm">icon</p> */}
          {icon}
        </div>
      </div>
    </Container>
  );
};

export default TaskCardComponent;
