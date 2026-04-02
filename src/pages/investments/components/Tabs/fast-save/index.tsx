import FastSaveCard from "./fast-save-cards";
// import InvestmentsStatCard from "./components/investments-stat-card";
import investmentCardIcon1 from "@assets/icons/investment-card-icon-1.svg";
import investmentCardIcon2 from "@assets/icons/investment-card-icon-2.svg";

function FastSave() {
  return (
    <div className="flex  flex-wrap justify-between gap-y-8 mt-[20px] mb-10">
      <FastSaveCard
        title="All Fast Save"
        increment="68.2M"
        icon={investmentCardIcon1}
        amount={10000000}
        bgColor="#E9F4FE"
      />
      <FastSaveCard
        title="Successful "
        increment="48.2M"
        icon={investmentCardIcon2}
        amount={10000000}
        bgColor="#EDF7ED"
      />
      <FastSaveCard
        title="Failed"
        increment="20M"
        icon={investmentCardIcon2}
        amount={10000000}
        bgColor="#FEECEB"
      />
    </div>
  );
}

export default FastSave;
