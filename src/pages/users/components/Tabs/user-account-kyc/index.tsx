import { useState } from "react";
import Container from "@/components/container";
import CustomImputComponent from "../../custom-imput-component";
import { MdOutlineModeEdit } from "react-icons/md";
import { LuEye } from "react-icons/lu";
import creditcard from "@assets/images/creditcard.png";
import bankcard from "@assets/images/bankcard.png";
import accesscard from "@assets/images/accesscard.png";
import BaseButton from "@/components/base-components/base-button";
import AccountEditHistory from "./account-edit-history";

function UserAccountKyc() {
  const [disabled, setDisabled] = useState(true);
  const ToggleDisable = () => {
    setDisabled(!disabled);
  };

  return (
    <>
      <div className=" flex  w-full justify-between space-x-4">
        <div className=" w-full">
          <div className="my-3">
            <p className="font-sans font-semibold text-[#002639]">
              Personnal Information
            </p>
          </div>
          <Container style="p-5 space-y-8 ">
            <CustomImputComponent label="BVN" icon={<MdOutlineModeEdit />} />
            <CustomImputComponent
              label="First Name"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent
              label="Last Name"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent
              label="Phone Number"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent
              label="Alternative Phone Number"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent label="Email" icon={<MdOutlineModeEdit />} />
            <CustomImputComponent
              label="Alternative Email"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent
              label="Residential Address"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent label="Gender" icon={<MdOutlineModeEdit />} />
            <CustomImputComponent
              label="Nationality"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent
              label="Marital Status"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent
              label="Date of Birth"
              icon={<MdOutlineModeEdit />}
            />
            <BaseButton
              style={`${
                disabled ? "bg-gray-400" : "bg-[#2BD9C7]"
              } flex justify-center items-center w-full h-[44px]`}
              disabled={disabled}
              onclick={ToggleDisable}
            >
              <p className=" font-sans font-semibold text-14 text-white text-lg">
                Save
              </p>
            </BaseButton>
          </Container>
        </div>

        <div className=" w-full">
          <div className="my-3">
            <p className="font-sans font-semibold text-[#002639]">
              Next Of Kin Details
            </p>
          </div>
          <Container style="p-5 space-y-8">
            <CustomImputComponent
              label="Full Name "
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent
              label="Relationship"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent label="Email" icon={<MdOutlineModeEdit />} />
            <CustomImputComponent
              label="Phone Number"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent label="Gender" icon={<MdOutlineModeEdit />} />
            <CustomImputComponent
              label="Residential Address"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent
              label="Alternative Phone Number"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent label="Email" icon={<MdOutlineModeEdit />} />
            <CustomImputComponent
              label="Alternative Email"
              icon={<MdOutlineModeEdit />}
            />
            <BaseButton
              style={`${
                disabled ? "bg-gray-400" : "bg-[#2BD9C7]"
              } flex justify-center items-center w-full h-[44px]`}
              disabled={disabled}
            >
              <p className=" font-sans font-semibold text-14 text-white text-lg">
                Save
              </p>
            </BaseButton>
          </Container>
          <div className="my-3">
            <p className="font-sans font-semibold text-[#002639]">
              Document Details
            </p>
          </div>
          <Container style="p-5 space-y-8 ">
            <CustomImputComponent label="ID Card" icon={<LuEye />} />
            <CustomImputComponent label="Utilty Bill" icon={<LuEye />} />
            <CustomImputComponent label="Bank Statement" icon={<LuEye />} />
          </Container>
        </div>
        <div className=" w-full">
          <div className="my-3">
            <p className="font-sans font-semibold text-[#002639]">
              Employment Details
            </p>
          </div>
          <Container style="p-5  space-y-8">
            <CustomImputComponent
              label="Name of Company"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent
              label="Employers Phone Number"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent
              label="Office Address"
              icon={<MdOutlineModeEdit />}
            />
            <CustomImputComponent
              label="Date of Employment"
              icon={<MdOutlineModeEdit />}
              date={"date"}
            />
            <CustomImputComponent
              label="Monthly Salary"
              icon={<MdOutlineModeEdit />}
            />
            <BaseButton
              style={`${
                disabled ? "bg-gray-400" : "bg-[#2BD9C7]"
              } flex justify-center items-center w-full h-[44px]`}
              disabled={disabled}
            >
              <p className=" font-sans font-semibold text-14 text-white text-lg">
                Save
              </p>
            </BaseButton>
          </Container>
          <div className="my-3">
            <p className=" font-sans font-semibold text-[#002639] ">
              Manage Payments
            </p>
          </div>
          <Container style="p-5 space-y-8 ">
            <div>
              <p className=" font-sans font-light text-[#002639] mb-4">Card</p>
              <img src={creditcard} alt="credit card" className=" w-[322px] " />
            </div>
            <div>
              <p className=" font-sans font-light text-[#002639] ">Banks</p>
              <img
                src={bankcard}
                alt="bank card"
                className=" w-[322px] my-5 "
              />

              <img
                src={accesscard}
                alt="acccess card"
                className=" w-[322px] my-5 "
              />
            </div>
          </Container>
        </div>
        <div className=" mt-10"></div>
      </div>
      <div className=" mt-10">
        <AccountEditHistory />
      </div>
    </>
  );
}

export default UserAccountKyc;
