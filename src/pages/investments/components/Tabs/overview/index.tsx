import Container from "@/components/container";
import StackedBar from "@/components/charts/stacked-barchart";
import ThreePieChartComponent from "@/components/charts/three-way-piechart";
function Overview() {
  return (
    <div className="flex w-full  mt-[20px] gap-x-5  ">
      <Container style={`w-[70%] px-10`}>
        <div className="">
          <div className="flex  space-x-10 items-center p-3  border-b-[1px] border-b-[#E5E5EF]">
            <div className=" flex items-center gap-2 ">
              <p className=" font-bold font-sans text-12 text-black">
                Flexi Investments
              </p>
              <div className=" w-2 h-2 bg-[#4D4D97] rounded-full" />
            </div>
            <div className=" flex items-center gap-2 ">
              <p className=" font-bold font-sans text-12 text-black">
                Target Investments
              </p>

              <div className=" w-2 h-2 bg-[#E5E5EF] rounded-full" />
            </div>
            <div className=" flex items-center gap-2 ">
              <p className=" font-bold font-sans text-12 text-black">
                Fixed Investments
              </p>

              <div className=" w-2 h-2 bg-[#B2B2F5] rounded-full" />
            </div>
          </div>

          <div className="">
            <StackedBar />
          </div>
        </div>
      </Container>
      <Container style={`w-[30%] pt-10 px-8`}>
        <div className="flex items-center justify-center">
          <ThreePieChartComponent
            width={250}
            height={250}
            innerRadius={80}
            outerRadius={110}
          />
        </div>
        <div className="pr-10 text-[#7398B3] text-14 font-sans mt-14 ">
          <div className=" flex items-center gap-2 font-bold  ">
            <div className=" w-2 h-2 bg-[#4D4D97] rounded-full" />
            <p>Flexi Investments</p>
            <p> 45%</p>
          </div>
          <div className=" flex items-center gap-2 font-bold ">
            <div className=" w-2 h-2 bg-[#E5E5EF] rounded-full" />
            <p>Target Investments</p>
            <p> 35%</p>
          </div>
          <div className=" flex items-center gap-2 font-bold  ">
            <div className=" w-2 h-2 bg-[#B2B2F5] rounded-full" />
            <p>Fixed Investments</p>
            <p> 25%</p>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Overview;
