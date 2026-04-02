import { useState } from "react";
import Container from "@/components/container";
import BaseXYAreaOnlyChart from "@/components/charts/baseXYAreaOnlyChart";
import KYCPieChart from "@/components/charts/kyc-pie-chart";
// import TwoLineChart from "@/components/charts/two-line-chart";
import Card from "./components/card";
import PeopPlusIcon from "@assets/icons/peopPlusIcon.svg";
import accountWallet from "@assets/icons/accountWallet.svg";
import UserKYCDetails from "../home/components/user-kyc-details";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
import KYCDetails from "../home/components/kyc-details";
import UserEnquirySection from "@/components/user-enquiry-section";
import SimpleLineChart from "@/components/charts/simple-line-chart";
const UserAccountKYC = () => {
  const [showDetails, setShowDetails] = useState(false);
  const toggleShowDetails = () => {
    setShowDetails(!showDetails);
  };
  const showUserDetails = () => {
    console.log("clicked");
  };
  return (
    <div className="w-full mt-1 bg-[#F9FDFF] px-3 ">
      <section className="flex flex-wrap justify-between gap-y-5 mt-[25px] ">
        <Card
          title="All Users"
          total={100}
          iconBackground="#E9F9FE"
          icon={PeopPlusIcon}
        />
        <Card
          title="Tier 1 Account"
          total={100}
          iconBackground="#FFF5E5"
          icon={PeopPlusIcon}
        />
        <Card
          title="Tier 2 Account"
          total={100}
          iconBackground="#EDF7ED"
          icon={PeopPlusIcon}
        />
        <Card
          title="Tier 3 Account"
          total={100}
          iconBackground="#FEECEB"
          icon={PeopPlusIcon}
        />
        <Card
          title="Personal Account"
          total={100}
          iconBackground="#FFF5E5"
          icon={PeopPlusIcon}
        />

        <Card
          title="Business Account"
          total={100}
          iconBackground=""
          icon={accountWallet}
        />
      </section>

      <div className="flex w-full  mt-[20px] gap-x-5  ">
        <Container style={`w-[70%] px-10`}>
          <h3 className="ml-6 font-semibold font-sans">
            KYC completion Rate over Time
          </h3>
          <div className="w-full">
            <BaseXYAreaOnlyChart
              height={380}
              legend="Savings"
              lineColor="cyan"
              areaColor="areaCyan"
              yAxisWidth={28}
            />
          </div>
        </Container>
        <Container style={`w-[30%] pt-5 px-8`}>
          <div className=" pb-5">
            <h3 className="ml-6 font-semibold ">
              KYC Completion Rate By Customer Type
            </h3>
          </div>
          <div className="w-full  flex items-center justify-center">
            <KYCPieChart
              width={250}
              height={250}
              header="KYC"
              disbursed="#F0E5FC"
              awaiting="#4A3AFF"
            />
          </div>
          <div className=" mt-10 flex justify-between pb-10">
            <div className=" flex space-x-5">
              <p className=" font-medium text-[#7398B3] text-16 font-sans">
                Individual 60%
              </p>
              <div className=" w-5 h-5 bg-[#4A3AFF] rounded-full" />
            </div>
            <div className=" flex space-x-8">
              <p className=" font-medium text-[#7398B3] text-16 font-sans">
                Business 40%
              </p>
              <div className=" w-5 h-5 bg-[#F0E5FC] rounded-full" />
            </div>
          </div>
        </Container>
      </div>

      <section>
        <Container style="mt-[20px]  w-full">
          <div className="w-full flex flex-col gap-4 rounded-lg shadow-chart px-8  bg-white">
            <div className="flex flex-row w-full">
              <div className=" flex  gap-20 mx-4 my-10">
                <div className=" w-36 h-10 border-[1px] border-orange  p-2 rounded- flex items-center justify-center rounded-md ">
                  <p className="text-14 font-medium text-orange font-sans">
                    Generate Report
                  </p>
                </div>
                <div className=" flex gap-3 text-[#7398B3] text-16 font-sans font-bold">
                  <div className=" flex gap-4 items-center  justify-center">
                    <div className=" w-2 h-2 bg-[#4A3AFF] rounded-full" />
                    <p className=" font-sans text-12 text-[#615E83] font-medium">
                      Tier-1-user
                    </p>
                  </div>
                  <div className=" flex gap-4 items-center  justify-center">
                    <div className=" w-2 h-2  bg-[#C893FD] rounded-full" />
                    <p className=" font-sans text-12 text-[#615E83] font-medium">
                      Tier-2-user
                    </p>
                  </div>
                  <div className=" flex gap-4 items-center  justify-center">
                    <div className=" w-2 h-2  bg-[#2BD8C6] rounded-full" />
                    <p className=" font-sans text-12 text-[#615E83] font-medium">
                      Tier-3-user
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="">
              <SimpleLineChart
                height={350}
                lineOneColor="#4A3AFF"
                lineTwoColor="#C893FD"
                lineThreeColor="#2BD8C6"
                legendOne="Tier-1-user"
                legendTwo="Tier-2-user"
                legendThree="Tier-3-user"
              />
            </div>
          </div>
        </Container>
      </section>
      <section className=" mt-10">
        <UserEnquirySection onclick={showUserDetails} />
      </section>
      <section>
        <UserKYCDetails />
        <div className=" mt-10">
          <div
            className=" w-[290px] h-[40px] border-[1px] border-teal flex items-center justify-center rounded-md  "
            onClick={toggleShowDetails}
          >
            <p className=" text-16 text-teal font-semibold font-sans">
              User Account/KYC Details
            </p>
            {showDetails ? (
              <GoTriangleUp className=" text-teal text-lg" />
            ) : (
              <GoTriangleDown className=" text-teal text-lg" />
            )}
          </div>
        </div>
        {showDetails && (
          <div>
            <KYCDetails />
          </div>
        )}
      </section>
    </div>
  );
};

export default UserAccountKYC;
