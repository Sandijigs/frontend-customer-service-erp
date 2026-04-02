import Container from "@/components/container";

import FilterSection from "@/components/filter-section";
import TaskCard from "./components/task-card";

import BarChartComponent from "../../components/charts/barchart";
import AreaChartComponent from "./components/area-chart";
import PieChartComponent from "../../components/charts/pie-chart";
import { Checkbox } from "antd";

import CardTable from "@/components/card-components/CardTable";

const Home = () => {
  const columns = [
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
      render: (text: string) => (
        <p className=" text-grey font-sans text-12 font-semibold">{text}</p>
      ),
    },
    {
      title: "Assignee",
      dataIndex: "Assignee",
      key: "Assignee",
      render: (text: string) => (
        <p className=" text-grey font-sans text-12 font-semibold">{text}</p>
      ),
    },
    {
      title: "Category",
      dataIndex: "Category",
      key: "Category",
      render: (text: string) => (
        <p className=" text-grey font-sans text-12 font-semibold">{text}</p>
      ),
    },
    {
      title: "Request Details",
      dataIndex: "Request Details",
      key: "Request Details",
      render: (text: string) => (
        <p className=" text-grey font-sans text-12 font-semibold">{text}</p>
      ),
    },
    {
      title: "Date/Time",
      dataIndex: "Date/Time",
      key: "Date/Time",
      render: (text: string) => (
        <p className=" text-grey font-sans text-12 font-semibold">{text}</p>
      ),
    },
    {
      title: "SLA ID/Time Used",
      dataIndex: "SLA ID/Time Used",
      key: "SLA ID/Time Used",
      render: (text: string) => (
        <p className=" text-grey font-sans text-12 font-semibold">{text}</p>
      ),
    },
    {
      title: "Status",
      dataIndex: "Status",
      key: "Status",
      render: (text: string) => (
        <div
          className={`  font-sans text-12 font-semibold  h-8 w-20 flex justify-center items-center rounded-3xl ${
            text === "Review"
              ? "bg-[#E9F4FE] text-[#2196F3]"
              : text === "Open"
              ? "bg-[#FFF5E5] text-[#FF9800]"
              : text === "Completed"
              ? "bg-[#EDF7ED] text-[#4BAF51]"
              : "bg-[#FEECEB] text-[#F44335]"
          }`}
        >
          <p>{text}</p>
        </div>
      ),
    },
    {
      title: "Priority",
      dataIndex: "Priority",
      key: "Priority",
      render: (text: string) => (
        <p className=" text-grey font-sans text-12 font-semibold">{text}</p>
      ),
    },
    {
      title: "Actions",
      dataIndex: "Actions",
      key: "Actions",
      render: (text: string) => (
        <div>
          <p className=" text-[#FD8136] font-sans text-12 font-semibold">
            {text}
          </p>
        </div>
      ),
    },
  ];

  const dataSource: { [key: string]: React.ReactNode }[] = [
    {
      checkbox: <Checkbox />,
      "S/N": "110101010100",
      Assignee: "Paul Jack",
      Category: "Personal Info",
      "Request Details": "Kindly verify phone...",
      "Date/Time": "02/09/2022, 10.23.03",
      "Due Date/Time": "02/09/2022, 10.23.03",
      "SLA ID/Time Used": "101010",
      Status: "Review",
      Priority: "high",
      Actions: "View",
    },
    {
      "S/N": "110101010100",
      Assignee: "Sarah fergurson",
      Category: "Personal",
      "Request Details": "in review",
      "Date/Time": "09/04/1934",
      "Due Date/Time": "09/04/1934",
      "SLA ID/Time Used": "101010",
      Status: "Open",
      Priority: "high",
      Actions: "View",
    },
    {
      "S/N": "110101010100",
      Assignee: "Sarah fergurson",
      Category: "Personal",
      "Request Details": "in review",
      "Date/Time": "09/04/1934",
      "Due Date/Time": "09/04/1934",
      "SLA ID/Time Used": "101010",
      Status: "Completed",
      Priority: "high",
      Actions: "View",
    },
    {
      "S/N": "110101010100",
      Assignee: "Sarah fergurson",
      Category: "Personal",
      "Request Details": "in review",
      "Date/Time": "09/04/1934",
      "Due Date/Time": "09/04/1934",
      "SLA ID/Time Used": "101010",
      Status: "Overdue",
      Priority: "high",
      Actions: "View",
    },
  ];
  return (
    <div className="w-full mt-1 bg-[#F9FDFF] px-6">
      <div className="flex flex-col items-start gap-3  mt-6">
        <div className="flex flex-col items-start gap-1">
          <h3 className="text-24 font-bold leading-6 text-center text-[#002639]">
            Hello Simbiat Buhari,
          </h3>
          <p className="text-16 text-center leading-6 font-bold text-[#7398B3]">
            Welcome to your dashboard
          </p>
        </div>
        <FilterSection />
      </div>
      <div className="w-full flex flex-wrap gap-x-[2%] gap-y-5 mt-[20px] ">
        <TaskCard
          title="All Tasks"
          amount="1000"
          iconbackground="bg-[#E9F4FE]"
          icon={
            <svg
              width="15"
              height="16"
              viewBox="0 0 15 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.1666 7.16668V12.975L5.99996 11.1917L1.83329 12.975V2.16668H6.83329V0.500014H1.83329C0.916626 0.500014 0.166626 1.25001 0.166626 2.16668V15.5L5.99996 13L11.8333 15.5V7.16668H10.1666ZM10.8583 5.50001L8.49996 3.14168L9.67496 1.96668L10.85 3.14168L13.8 0.191681L14.975 1.36668L10.8583 5.50001Z"
                fill="#002639"
              />
            </svg>
          }
        />
        <TaskCard
          title="Your Open Tasks"
          amount="597"
          iconbackground="bg-[#FFF5E5]"
          icon={
            <svg
              width="15"
              height="16"
              viewBox="0 0 15 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.1666 7.16668V12.975L5.99996 11.1917L1.83329 12.975V2.16668H6.83329V0.500014H1.83329C0.916626 0.500014 0.166626 1.25001 0.166626 2.16668V15.5L5.99996 13L11.8333 15.5V7.16668H10.1666ZM10.8583 5.50001L8.49996 3.14168L9.67496 1.96668L10.85 3.14168L13.8 0.191681L14.975 1.36668L10.8583 5.50001Z"
                fill="#002639"
              />
            </svg>
          }
        />
        <TaskCard
          title="Your Completed Tasks"
          amount="597"
          iconbackground="bg-[#EDF7ED]"
          icon={
            <svg
              width="15"
              height="16"
              viewBox="0 0 15 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.1666 7.16668V12.975L5.99996 11.1917L1.83329 12.975V2.16668H6.83329V0.500014H1.83329C0.916626 0.500014 0.166626 1.25001 0.166626 2.16668V15.5L5.99996 13L11.8333 15.5V7.16668H10.1666ZM10.8583 5.50001L8.49996 3.14168L9.67496 1.96668L10.85 3.14168L13.8 0.191681L14.975 1.36668L10.8583 5.50001Z"
                fill="#002639"
              />
            </svg>
          }
        />
        <TaskCard
          title="Your overdue Tasks"
          amount="597"
          iconbackground="bg-[#F2E7FE]"
          icon={
            <svg
              width="15"
              height="16"
              viewBox="0 0 15 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.1666 7.16668V12.975L5.99996 11.1917L1.83329 12.975V2.16668H6.83329V0.500014H1.83329C0.916626 0.500014 0.166626 1.25001 0.166626 2.16668V15.5L5.99996 13L11.8333 15.5V7.16668H10.1666ZM10.8583 5.50001L8.49996 3.14168L9.67496 1.96668L10.85 3.14168L13.8 0.191681L14.975 1.36668L10.8583 5.50001Z"
                fill="#002639"
              />
            </svg>
          }
        />
        <TaskCard
          title="Active Customers"
          amount="1000"
          iconbackground="bg-[#F2E7FE]"
          icon={
            <svg
              width="20"
              height="14"
              viewBox="0 0 20 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 8.75C4.66 8.75 0 9.92 0 12.25V14H14V12.25C14 9.92 9.34 8.75 7 8.75ZM2.34 12C3.18 11.42 5.21 10.75 7 10.75C8.79 10.75 10.82 11.42 11.66 12H2.34ZM7 7C8.93 7 10.5 5.43 10.5 3.5C10.5 1.57 8.93 0 7 0C5.07 0 3.5 1.57 3.5 3.5C3.5 5.43 5.07 7 7 7ZM7 2C7.83 2 8.5 2.67 8.5 3.5C8.5 4.33 7.83 5 7 5C6.17 5 5.5 4.33 5.5 3.5C5.5 2.67 6.17 2 7 2ZM14.04 8.81C15.2 9.65 16 10.77 16 12.25V14H20V12.25C20 10.23 16.5 9.08 14.04 8.81ZM13 7C14.93 7 16.5 5.43 16.5 3.5C16.5 1.57 14.93 0 13 0C12.46 0 11.96 0.13 11.5 0.35C12.13 1.24 12.5 2.33 12.5 3.5C12.5 4.67 12.13 5.76 11.5 6.65C11.96 6.87 12.46 7 13 7Z"
                fill="#002639"
              />
            </svg>
          }
        />
        <TaskCard
          title="Inactive Customers"
          amount="1000"
          iconbackground="bg-[#FEECEB]"
          icon={
            <svg
              width="20"
              height="14"
              viewBox="0 0 20 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 8.75C4.66 8.75 0 9.92 0 12.25V14H14V12.25C14 9.92 9.34 8.75 7 8.75ZM2.34 12C3.18 11.42 5.21 10.75 7 10.75C8.79 10.75 10.82 11.42 11.66 12H2.34ZM7 7C8.93 7 10.5 5.43 10.5 3.5C10.5 1.57 8.93 0 7 0C5.07 0 3.5 1.57 3.5 3.5C3.5 5.43 5.07 7 7 7ZM7 2C7.83 2 8.5 2.67 8.5 3.5C8.5 4.33 7.83 5 7 5C6.17 5 5.5 4.33 5.5 3.5C5.5 2.67 6.17 2 7 2ZM14.04 8.81C15.2 9.65 16 10.77 16 12.25V14H20V12.25C20 10.23 16.5 9.08 14.04 8.81ZM13 7C14.93 7 16.5 5.43 16.5 3.5C16.5 1.57 14.93 0 13 0C12.46 0 11.96 0.13 11.5 0.35C12.13 1.24 12.5 2.33 12.5 3.5C12.5 4.67 12.13 5.76 11.5 6.65C11.96 6.87 12.46 7 13 7Z"
                fill="#002639"
              />
            </svg>
          }
        />
      </div>

      <div className=" mt-10 w-full ">
        <Container style="  bg-[#FFFF] rounded-lg w-full">
          <div className="">
            <div className=" w-36 h-10 border-[1px] border-orange  p-2 rounded- flex items-center justify-center rounded-md ml-3 mt-5 ">
              <p className="text-14 font-medium text-orange font-sansz">
                Generate Report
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

      <div className="flex justify-between mt-10 w-full space-x-5">
        <Container style=" w-[62%] bg-[#FFFF]">
          <div className=" px-4">
            <p className=" text-14 font-semibold  text-black font-sans ">
              Customer's Growth - MOM
            </p>
          </div>

          <AreaChartComponent />
        </Container>
        <Container style=" w-[38%] bg-[#FFFF] rounded-lg ">
          <div className="w-full  flex  justify-center mb-5">
            <p className=" text-lg font-medium  text-black font-sans ">
              Customer Segmentation
            </p>
          </div>

          <div className="flex items-center justify-center">
            <PieChartComponent
              width={300}
              height={300}
              innerRadius={80}
              outerRadius={130}
              xPosition={45}
              yPosition={25}
              disbursed="#FF660A"
              awaiting="#29D4C4"
              caption="Customers"
              total="35,000,000"
              fillColor="#002639"
              fontSize="18px"
            />
          </div>
          <hr className="mt-4" />
          <div className=" mt-4 flex justify-around px-5">
            <div className=" flex  space-x-5 w-1/2">
              <p className=" font-bold text-[#002639] text-16 font-sans">
                Personal 60%
              </p>
              <div className=" w-5 h-5 bg-[#FF8009] rounded-full" />
            </div>
            <div className=" flex  space-x-5 w-1/2">
              <p className=" font-bold text-[#002639] text-16 font-sans">
                Business 60%
              </p>
              <div className=" w-5 h-5 bg-teal rounded-full" />
            </div>
          </div>
        </Container>
      </div>
      <div className="">
        <CardTable title="Recent Task " columns={columns} data={dataSource} />
      </div>
    </div>
  );
};

export default Home;
