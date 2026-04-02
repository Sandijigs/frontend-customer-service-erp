import CardTable from "@/components/card-components/CardTable";
import Checkbox from "antd/es/checkbox/Checkbox";
// import Container from "@/components/container";
// import HistoryCard from "@/components/card-components/history-card";
import InvestmentHistory from "./components/investment-history";
import InvestmentCards from "./components/investment-cards";
import moneyIcon from "@assets/icons/money-icon.svg";
import PiggyIcon from "@assets/icons/piggy-icon.svg";
import emptyState from "@assets/icons/empty-state.gif";

const Investments = () => {
  const investmentColumns = [
    {
      title: <Checkbox />,
      dataIndex: "checkbox",
      key: "checkbox",
      render: () => <Checkbox />,
    },
    {
      title: "S/N",
      dataIndex: "S/N",
      key: "S/N",
    },
    {
      title: "Plan Name",
      dataIndex: "Plan Name",
      key: "Plan Name",
    },
    {
      title: "Amount",
      dataIndex: "Amount",
      key: "Amount",
    },
    {
      title: "Interest Rate (P.A)",
      dataIndex: "Interest Rate (P.A)",
      key: "Interest Rate (P.A)",
    },
    {
      title: "Amount at MMaturity ",
      dataIndex: "Amount at Maturity",
      key: "Amount at Maturity",
    },
    {
      title: " ",
      dataIndex: "Investment ID",
      key: "Investment ID",
    },
  ];

  const investmentDataSource: { [key: string]: React.ReactNode }[] = [
    {
      checkbox: <Checkbox />,
      "S/N": "1",
      "Plan Name": "Emergency Kit",
      Amount: "N300,00",
      "Interest Rate (P.A)": "12%",
      "Amount at Maturity": "N320,000",
      "Investment ID": "kurh5890",
    },
    {
      checkbox: <Checkbox />,
      "S/N": "2",
      "Plan Name": "Japa things",
      Amount: "N300,00",
      "Interest Rate (P.A)": "12%",
      "Amount at Maturity": "N320,000",
      "Investment ID": "kurh5890",
    },
  ];

  return (
    <div>
      <section>
        <div className=" flex space-x-3">
          <InvestmentCards
            title="Total Investment"
            icon={PiggyIcon}
            subtitle="active plans"
            amount="N100,000"
            num="3"
            icon2={moneyIcon}
            height={20}
            width={20}
          />
          <InvestmentCards
            title="flexi Investment"
            icon={emptyState}
            height={60}
            width={60}
            // subtitle="active plans"
            // amount="N100,000"
            // num="3"
            // icon2={moneyIcon}
          />
          <InvestmentCards
            title="Target Investment"
            icon={PiggyIcon}
            subtitle="active Target"
            amount="N100,000"
            num="3"
            icon2={moneyIcon}
            height={20}
            width={20}
          />
          <InvestmentCards
            title="Fixed Investment"
            icon={PiggyIcon}
            subtitle="actives"
            amount="N100,000"
            num="2"
            icon2={moneyIcon}
            height={20}
            width={20}
          />
          <InvestmentCards
            title="Total Withdrawal"
            icon={PiggyIcon}
            subtitle="active plans"
            amount="N100,000"
            num="3"
            icon2={moneyIcon}
            height={20}
            width={20}
          />
        </div>
      </section>
      <section>
        <CardTable
          title="Investments"
          columns={investmentColumns}
          data={investmentDataSource}
        />
      </section>

      <InvestmentHistory />
    </div>
  );
};

export default Investments;
