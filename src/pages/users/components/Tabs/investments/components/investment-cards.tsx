import Container from "@/components/container";

interface InvestmentCardsCardType {
  title?: string;
  subtitle?: string;
  amount?: string;
  num?: string;
  icon?: string;
  icon2?: string;
  height: number;
  width: number;
}

const InvestmentCards = ({
  title,
  subtitle,
  amount,
  num,
  icon,
  icon2,
  height,
  width,
}: InvestmentCardsCardType) => {
  return (
    <Container style=" w-[20%] h-[120px] mt-5 ">
      <div className=" space-y-3">
        <div className="font-sans font-medium text-black text-14">
          <p>{title}</p>
        </div>
        <div className=" flex font-sans font-medium text-[#7398B3] text-14 space-x-2 ">
          <img src={icon} alt="savings" height={height} width={width} />
          <div className=" flex space-x-1">
            <p>{num}</p>
            <p>{subtitle}</p>
          </div>
        </div>
        {icon2 ? (
          <div className=" flex space-x-1">
            <img src={icon2} alt="" />
            <p className=" font-sans font-medium text-black text-14">
              {amount}
            </p>
          </div>
        ) : (
          ""
        )}
      </div>
    </Container>
  );
};

export default InvestmentCards;
