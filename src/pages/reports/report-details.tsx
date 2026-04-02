import ReportCard from "./report-card";
import userIcon from "@assets/icons/users-icon.svg";
import Container from "@/components/container";
import BarChartComponent from "../../components/charts/barchart";
const ReportDetails = () => {
  return (
    <>
      <div className="flex  flex-wrap justify-between gap-y-5 mt-[20px]">
        <ReportCard
          title="All Users"
          value="10.2M"
          icon={userIcon}
          iconBgColor="bg-[#E9F4FE]"
        />
        <ReportCard
          title="Tier 1 Account"
          value="10.2M"
          icon={userIcon}
          iconBgColor="bg-[#FFF5E5]"
        />
        <ReportCard
          title="Tier 2 Account"
          value="10.2M"
          icon={userIcon}
          iconBgColor="bg-[#EDF7ED]"
        />
        <ReportCard
          title="Tier 3 Account"
          value="3.2M"
          icon={userIcon}
          iconBgColor="bg-[#FEECEB]"
        />
        <ReportCard
          title="Personal Account"
          value="3.2M"
          icon={userIcon}
          iconBgColor="bg-[#FEECEB]"
        />
        <ReportCard
          title="Business Account"
          value="3.2M"
          icon={userIcon}
          iconBgColor="bg-[#FEECEB]"
        />
      </div>
      <div className=" mt-10 ">
        <Container style="  bg-[#FFFF] rounded-lg w-full pb-10">
          <div className="">
            <div className=" flex items-center justify-between px-4 mt-5 border-b-[#E5E5EF] border-b-[1px] pb-5">
              <div className=" w-36 h-10 border-[1px] border-orange  p-2 rounded- flex items-center justify-center rounded-md ">
                <p className="text-14 font-medium text-orange font-sansz">
                  Generate Report
                </p>
              </div>
              <p className="text-14 font-medium text-black font-sansz">
                Tier 1 Accounts
              </p>
            </div>

            <div className="flex flex-col justify-center items-center h-full pt-[60px] w-full ">
              <BarChartComponent
                legend="Revenue"
                height={330}
                color="lightPurple"
                activeColor="lightPurpleActive"
              />
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default ReportDetails;
