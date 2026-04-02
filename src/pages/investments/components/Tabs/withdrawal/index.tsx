import investmentCardIcon1 from "@assets/icons/investment-card-icon-1.svg";
import investmentCardIcon2 from "@assets/icons/investment-card-icon-2.svg";
import FastSaveCard from "../fast-save/fast-save-cards";
function Withdrawal() {
  return (
    <div className="flex  flex-wrap justify-between  gap-y-8 mt-[20px] mb-10">
      <FastSaveCard
        title="All Withdrawals"
        increment="68.2M"
        icon={investmentCardIcon1}
        amount={10000000}
        bgColor="#E9F4FE"
      />
      <FastSaveCard
        title="Successful Withdrawal "
        increment="48.2M"
        icon={investmentCardIcon2}
        amount={10000000}
        bgColor="#EDF7ED"
      />
      <FastSaveCard
        title="Failed Withdrawal"
        increment="20M"
        icon={investmentCardIcon2}
        amount={10000000}
        bgColor="#FEECEB"
      />
    </div>
  );
}

export default Withdrawal;
