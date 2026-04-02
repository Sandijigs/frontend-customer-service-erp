// import { formatAmount } from "@/utilities";
// import PeopPlusIcon from "@assets/icons/peopPlusIcon.svg";
import Container from "@/components/container";

type CardProps = {
  title?: string;
  icon?: string;
  total?: number;
  iconBackground?: string;
  // backgroundColor: string;
};

const Card = ({ title, total, iconBackground, icon }: CardProps) => {
  return (
    <Container style={`w-[32%] h-[105px] px-5  bg-white font-sans space-y-7 `}>
      <div>
        <p className="font-bold text-black text-14">{title}</p>
      </div>
      <div className="flex justify-between items-center">
        <p className="text-[#7398B3] text-xl">{total}</p>
        <div
          className="w-10 h-10 flex items-center justify-center rounded-md"
          style={{ backgroundColor: iconBackground }}
        >
          <img src={icon} alt="Icon" />
        </div>
      </div>
    </Container>
  );
};

export default Card;
