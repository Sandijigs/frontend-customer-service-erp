import Container from "@/components/container";
import { formatAmount } from "@/utilities";
import moneyIcon from "@assets/icons/money-icon.svg";

type FastSaveCardProps = {
  title: string;
  icon: string;
  amount: number;
  increment: string;
  bgColor?: string;
};

const FastSaveCard = ({
  title,
  icon,
  amount,
  increment,
  bgColor,
}: FastSaveCardProps) => {
  return (
    <Container style={`w-[32.5%] h-[108px] bg-[${bgColor}]`}>
      <div>
        <p className="font-bold text-black text-14">{title}</p>
      </div>
      <div className="flex gap-[2px] py-[8px]">
        <img src={icon} />
        <p className="text-12 font-bold text-grey">{increment}</p>
      </div>
      <div className="flex gap-[10px]">
        <img src={moneyIcon} />
        <p className="text-[24px] text-black">{formatAmount(amount)}</p>
      </div>
    </Container>
  );
};

export default FastSaveCard;
