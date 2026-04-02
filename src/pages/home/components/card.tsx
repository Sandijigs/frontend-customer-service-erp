type CardProps = {
  title: string;
  value: number;
  icon: string;
  style?: string;
  message: string;
};

const Card = ({ title, value, icon, style, message }: CardProps) => {
  return (
    <div className={`p-2 w-[210px] h-[128px] rounded-md ${style}`}>
      <h5 className="text-16 font-bold">{title}</h5>
      <div className="flex mt-[48px]">
        <p className="text-12 p-[2px]">{value || message}</p>
        <img src={icon} />
      </div>
    </div>
  );
};

export default Card;
