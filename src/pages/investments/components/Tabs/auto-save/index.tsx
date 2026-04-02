import InvestmentsStatCard from "../../investments-stat-card";
import investmentCardIcon1 from "@assets/icons/investment-card-icon-1.svg";
import investmentCardIcon2 from "@assets/icons/investment-card-icon-2.svg";

function AutoSave() {
  return (
    <div className="flex  flex-wrap justify-between  gap-y-8 mt-[20px] mb-10">
      <InvestmentsStatCard
        title="All Auto Save"
        increment="68.2M"
        icon={investmentCardIcon1}
        amount={10000000}
      />
      <InvestmentsStatCard
        title="Successful Auto Save "
        increment="48.2M"
        icon={investmentCardIcon2}
        amount={10000000}
      />
      <InvestmentsStatCard
        title="Failed Auto Save"
        increment="20M"
        icon={investmentCardIcon2}
        amount={10000000}
      />
      <InvestmentsStatCard
        title="Frequency Daily"
        increment="20k"
        icon={investmentCardIcon2}
        amount={10000000}
      />
      <InvestmentsStatCard
        title="Frequency Weekly"
        increment="20k"
        icon={investmentCardIcon2}
        amount={10000000}
      />
      <InvestmentsStatCard
        title="Frequency Monthly"
        increment="20k"
        icon={investmentCardIcon2}
        amount={10000000}
      />
    </div>
  );
}

export default AutoSave;
