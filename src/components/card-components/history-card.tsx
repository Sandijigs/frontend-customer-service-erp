import { useNavigate } from "react-router-dom";
interface HistoryCardType {
  title: string;
  amount: string;
  time: string;
  no: string;
  icon?: string;
}

const HistoryCard = ({ title, no, time, amount, icon }: HistoryCardType) => {
  const navigate = useNavigate();
  const handleclick = () => {
    navigate("/Loans/repayment-history");
  };
  return (
    <div
      className=" w-full h-[75px] bg-[#F5F5F5]  p-5 flex space-x-10 "
      onClick={handleclick}
    >
      {icon ? (
        <div className="flex items-center justify-center  bg-[#FFFF]  w-16 h-16 rounded-full relative bottom-3">
          <img src={icon} alt="" width={40} height={40} />
        </div>
      ) : (
        ""
      )}
      <div className=" flex justify-between w-full">
        <div className=" space-y-[1px]">
          <p className=" text-14 font-sans text-black font-medium">{`${title}(${no})`}</p>
          <p className=" text-14 font-sans text-[#909090] font-medium">
            {time}
          </p>
        </div>
        <div>
          <p className=" text-14 font-sans text-black font-semibold">
            {amount}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HistoryCard;
