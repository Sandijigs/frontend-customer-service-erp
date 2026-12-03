import oxygenIcon from "@assets/icons/oxygen-icon.svg";
import oxygenIconText from "@assets/icons/oxygen-icon-text.svg";
import barIcon from "@assets/icons/bar-icon.svg";
// import searchIcon from "@assets/icons/search-icon.svg";
import notificationBellIcon from "@assets/icons/notification-bell.svg";
import avatar from "@assets/icons/avatar-image.png";
import { CURRENT_USER } from "@/constants/dashboard";
const Topbar = () => {
  return (
    <div className="h-[97px] w-screen z-50 shadow-md flex items-center gap-[20px] bg-white">
      <div className="w-[10%] h-full flex flex-col items-center justify-center ">
        <img src={oxygenIcon} alt="oxygen icon" />
        <img src={oxygenIconText} />
      </div>
      <div className="flex items-center w-[85%] justify-between">
        <div className="flex items-center gap-[20px]">
          <img src={barIcon} />
          {/* <div className="flex bg-[#F2FFFE] py-[12px] pl-[16px] w-[314px]">
            <img src={searchIcon} />
            <input placeholder="Search" className="outline-none bg-[#F2FFFE]" />
          </div> */}
        </div>
        <div className="flex items-center gap-[16px]">
          <div className="w-[38px] h-[38px] bg-[#EBF5FF] rounded-[100px] p-[7px]">
            <img src={notificationBellIcon} />
          </div>
          <div className="flex items-center gap-[13px]">
            <img src={avatar} />
            <span>
              <p className="text-13 text-black">{CURRENT_USER.name}</p>
              <p className="text-12 font-bold text-black">{CURRENT_USER.role}</p>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Topbar;
