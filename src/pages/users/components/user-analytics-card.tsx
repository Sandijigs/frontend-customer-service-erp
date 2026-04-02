import Container from "@/components/container";

type UserAnalyticsCardProp = {
  title: string;
  value: string;
  icon: string;
  style?: string;
  iconBgColor: string;
};

const UserAnalyticsCard = ({
  title,
  value,
  icon,
  style,
  iconBgColor,
}: UserAnalyticsCardProp) => {
  return (
    <Container
      style={`border-[0.5px] px-4 w-[23.5%] h-36 rounded-md space-y-14 ${style}`}
    >
      <h5 className="text-16 font-bold ">{title}</h5>
      <div className="flex  justify-between items-center">
        <p className="text-[34px] p-[2px] text-grey ">{value}</p>
        <div
          className={`${iconBgColor} flex items-center rounded-md justify-center w-[30px] h-[30px]`}
        >
          <img src={icon} />
        </div>
      </div>
    </Container>
  );
};

export default UserAnalyticsCard;
