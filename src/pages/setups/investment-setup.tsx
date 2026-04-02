import BaseButton from "@/components/base-components/base-button";
import Container from "@/components/container";
import EmptyTable from "@/components/empty-table";
import addCircleIcon from "@assets/icons/add-circle-icon.svg";

const InvestmentSetup = () => {
  return (
    <div className="w-[90%] ml-[31px]">
      <Container style="px-[0px] mt-10">
        <p className="text-14 font-bold text-black p-5">Set up Investments</p>
        <div className="w-full overflow-x-scroll">
          <EmptyTable
            headers={[
              "S/N",
              "Date Created",
              "Created By",
              "Last Edited",
              "Edited By",
              "No of Edits",
            ]}
          >
            <p className="text-center text-12 font-bold py-5">
              You have not set up any investments
            </p>
            <div className="w-full flex justify-center">
              <BaseButton style="bg-teal  flex gap-[5px] hover:border-none border-none justify-center items-center">
                <p className="text-14 font-bold text-white">
                  SETUP INVESTMENTS
                </p>
                <img src={addCircleIcon} />
              </BaseButton>
            </div>
          </EmptyTable>
        </div>
      </Container>
    </div>
  );
};

export default InvestmentSetup;
