import Container from "@/components/container";

type ReportCardProp = {
  title: string;
  value: string;
  icon: string;
  style?: string;
  iconBgColor: string;
};

const ReportCard = ({
  title,
  value,
  icon,

  iconBgColor,
}: ReportCardProp) => {
  return (
    <Container style="w-[32.9%] h-[148px] border-[0.5px] ">
      <h5 className="text-16 font-bold">{title}</h5>
      <div className="flex mt-[48px] justify-between items-center">
        <p className="text-[34px] p-[2px] text-grey">{value}</p>
        <div
          className={`${iconBgColor} flex items-center rounded-md justify-center w-[30px] h-[30px]`}
        >
          <img src={icon} />
        </div>
      </div>
    </Container>
  );
};

export default ReportCard;
