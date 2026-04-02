import UserAnalyticsCard from "./components/user-analytics-card";
import UserInquiry from "./components/user-inquiry";
import UserReport from "./components/user-report";
import UserDetails from "./components/user-details";
import userIcon from "@assets/icons/users-icon.svg";

const Users = () => {
  return (
    <div className="w-full mt-8 bg-[#F9FDFF] px-10 space-y-10">
      {/* <div className="flex flex-wrap space-x-4 mt-[20px]"> */}
      <div className="w-full flex flex-wrap justify-between gap-y-5  ">
        <UserAnalyticsCard
          title="All Users"
          value="10.2M"
          icon={userIcon}
          iconBgColor="bg-[#E9F4FE]"
        />
        <UserAnalyticsCard
          title="New Users"
          value="10.2M"
          icon={userIcon}
          iconBgColor="bg-[#FFF5E5]"
        />
        <UserAnalyticsCard
          title="Active Users"
          value="10.2M"
          icon={userIcon}
          iconBgColor="bg-[#EDF7ED]"
        />
        <UserAnalyticsCard
          title="Inactive Users"
          value="3.2M"
          icon={userIcon}
          iconBgColor="bg-[#FEECEB]"
        />
      </div>

      <div className=" w-full flex  space-x-3">
        <UserInquiry />
        <UserReport />
      </div>
      <div>
        <UserDetails />
      </div>
    </div>
  );
};

export default Users;
