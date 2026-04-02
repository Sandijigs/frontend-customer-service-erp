import UserBottomTab from "./user-bottom-tab";
import UserAvatar from "@assets/images/userAvatar.png";

const UserDetails = () => {
  return (
    <div className="">
      <div className=" w-full flex justify-between mt-10 pr-24">
        <div className=" space-y-3">
          <div className=" w-32 h-32 border-teal border-[1px] rounded-full flex items-center justify-center">
            <img src={UserAvatar} alt="" className=" w-[122px] h-[122px]" />
          </div>
          <div className=" w-full flex justify-center">
            <div className=" bg-[#E9F4FE] w-24 h-8 p-1  flex items-center justify-center rounded-xl">
              <p className="text-[#002639] font-sans font-semibold text-12">
                Tire 3 account
              </p>
            </div>
          </div>
        </div>
        <div className=" space-y-5">
          <div className=" font-sans font-semibold text-14">
            <p className=" text-[#95B2C6]">Name</p>
            <p className=" text-[#002639]"> Sam Ohio</p>
          </div>
          <div className=" font-sans font-semibold text-14">
            <p className=" text-[#95B2C6]">Account Number</p>
            <p className=" text-[#002639]"> 0987654321</p>
          </div>

          <div className=" font-sans font-semibold text-14">
            <p className=" text-[#95B2C6]">Phone Number</p>
            <p className=" text-[#002639]"> 08032256478</p>
          </div>
        </div>
        <div className=" space-y-5">
          <div className=" font-sans font-semibold text-14">
            <p className=" text-[#95B2C6]">Account ID</p>
            <p className=" text-[#002639]"> ID3245678901</p>
          </div>
          <div className=" font-sans font-semibold text-14">
            <p className=" text-[#95B2C6]">BVN</p>
            <p className=" text-[#002639]"> 123*****89</p>
          </div>
          <div className=" font-sans font-semibold text-14">
            <p className=" text-[#95B2C6]">Debit Service Eligibilty</p>
            <p className=" text-[#002639]"> &#8358;10,0000</p>
          </div>
        </div>
        <div className=" space-y-5">
          <div className=" font-sans font-semibold text-14">
            <p className=" text-[#95B2C6]">Account Balance</p>
            <p className=" text-[#002639]"> &#8358;4,600,000</p>
          </div>
          <div className=" font-sans font-semibold text-14">
            <p className=" text-[#95B2C6]">Account Creation date</p>
            <p className=" text-[#002639]"> 23/02/2023</p>
          </div>
          <div className=" font-sans font-semibold text-14">
            <p className=" text-[#95B2C6]">Account Type</p>
            <p className=" text-[#4CAF50]"> Active</p>
          </div>
        </div>
        <div className=" space-y-5">
          <div className=" font-sans font-semibold text-14">
            <p className=" text-[#95B2C6]"> Eligibilty Amount</p>
            <p className=" text-[#002639]"> &#8358;10,000,000</p>
          </div>
          <div className=" font-sans font-semibold text-14">
            <p className=" text-[#95B2C6]">Account Status</p>
            <p className=" text-[#002639]"> Personal</p>
          </div>
          <div className=" font-sans font-semibold text-14">
            <p className=" text-[#95B2C6]">Total Active Time</p>
            <p className=" text-[#002639]"> 480hrs,30min</p>
          </div>
        </div>
      </div>
      <div className=" w-full mt-10">
        <UserBottomTab />
      </div>
    </div>
  );
};

export default UserDetails;
