import Container from "@/components/container";

interface TransactionsCardsCardType {
  title?: string;
  subtitle?: string;
  amount?: string;
  num?: string;
  icon?: string;
  icon2?: string;

  color: string;
}

const TransactionsCards = ({
  title,
  subtitle,
  amount,
  num,
  icon,
  icon2,
  color,
}: TransactionsCardsCardType) => {
  return (
    <Container style={`bg-[${color}] w-[32.5%] h-[120px] mt-5 px-3`}>
      <div className=" space-y-3">
        <div className="font-sans font-medium text-black text-16">
          <p>{title}</p>
        </div>
        <div className=" flex font-sans font-medium text-[#7398B3] text-14 space-x-2 ">
          <img src={icon} alt="savings" />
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

export default TransactionsCards;
