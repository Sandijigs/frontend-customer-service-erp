import { useState } from "react";
import { CaretDownOutlined } from "@ant-design/icons";
// import emptyStateGif from "@assets/icons/empty-state.gif";
import Container from "@/components/container";
import DottedContainer from "@/components/dotted-container";

const AccountEditHistory = () => {
  const [openHistory, setopenHistory] = useState(false);
  const toggleOpenHistory = () => {
    setopenHistory(!openHistory);
  };
  return (
    <div>
      <div className=" w-full flex items-center  justify-between px-5">
        <div className=" flex justify-center items-center ">
          <div>
            <p className="font-bold text-12 text-black  font-sans ">
              Account Edit History
            </p>
          </div>
          <div className="p-5 " onClick={toggleOpenHistory}>
            <CaretDownOutlined />
          </div>
        </div>
        <div>
          <p className=" font-sans font-medium text-orange text-14">View All</p>
        </div>
      </div>
      {openHistory && (
        <div>
          {/* <div className="w-full flex flex-col items-center justify-center">
            <img
              src={emptyStateGif}
              alt="emptystate"
              className="w-[300px] h-[300px]"
            />
            <div>
              <p>You have not Edited any file</p>
            </div>
          </div> */}
          <div>
            <Container style=" w-full space-x-5  space-y-5 bg-[#FFFF] rounded-lg  flex flex-wrap item-center px-10 py-5">
              <Container style=" w-[550px] bg-backgroundGrey px-5 ">
                <div className=" space-y-3">
                  <p className=" font-sans font-semibold text-14 text-black">
                    Category:Personal Information
                  </p>
                  <DottedContainer style="w-1/2 bg-[#FFFF] ">
                    <p className=" font-sans font-medium text-black text-13">
                      First Name
                    </p>
                    <div className=" flex space-x-2">
                      <p className=" font-sans font-medium text-grey text-13">
                        Existing Information:
                      </p>
                      <p className=" font-sans font-semibold text-black text-13">
                        Sam Ohio
                      </p>
                    </div>
                    <div className=" flex space-x-2">
                      <p className=" font-sans font-medium text-grey text-13">
                        New Information:
                      </p>
                      <p className=" font-sans font-semibold text-black text-13">
                        First Name
                      </p>
                    </div>
                  </DottedContainer>
                  <DottedContainer style="w-1/2 bg-[#FFFF] ">
                    <p className=" font-sans font-medium text-black text-13">
                      Last Name
                    </p>
                    <div className=" flex space-x-2">
                      <p className=" font-sans font-medium text-grey text-13">
                        Existing Information:
                      </p>
                      <p className=" font-sans font-semibold text-black text-13">
                        Sam Ohio
                      </p>
                    </div>
                    <div className=" flex space-x-2">
                      <p className=" font-sans font-medium text-grey text-13">
                        New Information:
                      </p>
                      <p className=" font-sans font-semibold text-black text-13">
                        Sam Dave
                      </p>
                    </div>
                  </DottedContainer>
                </div>
                <div className="space-y-3 mt-5">
                  <p className=" font-semibold font-sans text-grey text-13">
                    Executed by
                    <span className="text-black"> onisigho Amara </span>
                    24/02/2023 at 5.59pm
                  </p>
                  <p className=" font-semibold font-sans text-grey text-13">
                    Executed by
                    <span className="text-black">Sarah Abdul </span>
                    24/02/2023 at 5.59pm
                  </p>
                </div>
              </Container>
              <Container style=" w-[550px] bg-backgroundGrey ">
                <div className=" space-y-3">
                  <p className=" font-sans font-semibold text-14 text-black">
                    Category:Document Details
                  </p>
                  <DottedContainer style="w-1/2 bg-[#FFFF]">
                    <p className=" font-sans font-medium text-black text-13">
                      First Name
                    </p>
                    <div className=" flex space-x-2">
                      <p className=" font-sans font-medium text-grey text-13">
                        Existing Information:
                      </p>
                      <p className=" font-sans font-semibold text-black text-13">
                        Sam Ohio
                      </p>
                    </div>
                    <div className=" flex space-x-2">
                      <p className=" font-sans font-medium text-grey text-13">
                        New Information:
                      </p>
                      <p className=" font-sans font-semibold text-black text-13">
                        First Name
                      </p>
                    </div>
                  </DottedContainer>
                  <DottedContainer style="w-1/2 bg-[#FFFF]">
                    <p className=" font-sans font-medium text-black text-13">
                      First Name
                    </p>
                    <div className=" flex space-x-2">
                      <p className=" font-sans font-medium text-grey text-13">
                        Existing Information:
                      </p>
                      <p className=" font-sans font-semibold text-black text-13">
                        Sam Ohio
                      </p>
                    </div>
                    <div className=" flex space-x-2">
                      <p className=" font-sans font-medium text-grey text-13">
                        New Information:
                      </p>
                      <p className=" font-sans font-semibold text-black text-13">
                        First Name
                      </p>
                    </div>
                  </DottedContainer>
                </div>
                <div className="space-y-3 mt-5">
                  <p className=" font-semibold font-sans text-grey text-13">
                    Executed by
                    <span className="text-black"> onisigho Amara </span>
                    24/02/2023 at 5.59pm
                  </p>
                  <p className=" font-semibold font-sans text-grey text-13">
                    Executed by
                    <span className="text-black">Sarah Abdul </span>
                    24/02/2023 at 5.59pm
                  </p>
                </div>
              </Container>
              <Container style=" relative right-5 w-[550px] bg-backgroundGrey ">
                <div className=" space-y-3">
                  <p className=" font-sans font-semibold text-14 text-black">
                    Category:Security Question
                  </p>
                  <DottedContainer style="w-1/2 bg-[#FFFF]">
                    <p className=" font-sans font-medium text-black text-13">
                      Security Queston Reset
                    </p>
                  </DottedContainer>
                </div>
                <div className="space-y-3 mt-5">
                  <p className=" font-semibold font-sans text-grey text-13">
                    Executed by
                    <span className="text-black"> onisigho Amara </span>
                    24/02/2023 at 5.59pm
                  </p>
                </div>
              </Container>
            </Container>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountEditHistory;
