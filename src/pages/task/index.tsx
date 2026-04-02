import TaskCardComponent from "./components/task-card-component";
import Checkbox from "antd/es/checkbox/Checkbox";
import Container from "@/components/container";

import CardTable from "@/components/card-components/CardTable";
import { Flex, Progress } from "antd";
import { GoTriangleDown } from "react-icons/go";
import StackedBar from "@/components/charts/stacked-barchart";
const Task = () => {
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
    <div className="w-full mt-1 bg-[#F9FDFF] px-10  ">
      <div className="flex flex-wrap justify-between mt-[20px] gap-y-4 ">
        <TaskCardComponent
          title="Your Task"
          amount="1000"
          background="#E9F4FE"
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
        <TaskCardComponent
          title="High Priority Task"
          amount="597"
          background="FEEFCEB"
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
        <TaskCardComponent
          title="Low Priority Task"
          amount="597"
          background="#FFF5E5"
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
        <TaskCardComponent
          title="Medium Priority Task"
          amount="597"
          background="#F2E7FE"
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
      </div>
      <div className="flex w-full  mt-[20px] gap-x-5  ">
        <Container style={`w-[70%] px-10`}>
          <div className="">
            <div className="flex  space-x-10 items-center p-3  border-b-[1px] border-b-[#E5E5EF]">
              <div className=" flex items-center gap-2 ">
                <p className=" font-bold font-sans text-[10px] text-black">
                  Flexi Investments
                </p>
                <div className=" w-2 h-2 bg-[#4D4D97] rounded-full" />
              </div>
              <div className=" flex items-center gap-2 ">
                <p className=" font-bold font-sans text-[10px] text-black">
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
        <Container style={`w-[30%] pt-5 px-8`}>
          <div className="flex items-center gap-20">
            <div className="text-[#002639] text-14 font-sans font-bold w-2/3 ">
              <p> Task Progress Tracker</p>
            </div>
            <div className="bg-[#E9F4FE] w-32 h-10 flex items-center justify-center rounded-3xl ">
              <p className="text-[#002639] text-14 font-sans font-bold">
                13/03/2023
              </p>
            </div>
          </div>
          <div className="w-full h-[1px] bg-[#E5E5EF] mt-5" />
          <div className="">
            <Flex gap="small" vertical>
              <div className=" mt-6">
                <div className="text-14 font-sans font-semibold  flex justify-between pr-3 ">
                  <p className="  text-[#002639]">Open</p>
                  <p className=" text-[#2196F3]">121,799</p>
                </div>
                <Progress
                  percent={100}
                  strokeColor={"#2196F3"}
                  size={[360, 30]}
                  showInfo={false}
                  strokeLinecap="square"
                />
              </div>

              <div className=" mt-3">
                <div className="text-14 font-sans font-semibold  flex justify-between pr-3 ">
                  <p className="  text-[#002639]">In Progress</p>
                  <p className=" text-[#FF9800]">50,799</p>
                </div>
                <Progress
                  percent={50}
                  strokeColor={"#FF9800"}
                  size={[360, 30]}
                  showInfo={false}
                  strokeLinecap="square"
                />
              </div>
              <div className=" mt-3">
                <div className="text-14 font-sans font-semibold  flex justify-between pr-3 ">
                  <p className="  text-[#002639]">Completed</p>
                  <p className=" text-[#4CAF50]">25,799</p>
                </div>
                <Progress
                  percent={30}
                  strokeColor={"#4CAF50"}
                  size={[360, 30]}
                  showInfo={false}
                  strokeLinecap="square"
                />
              </div>
              <div className=" mt-3">
                <div className="text-14 font-sans font-semibold flex justify-between pr-3 ">
                  <p className="  text-[#002639]">Overdue</p>
                  <p className=" text-[#F44335]">5,799</p>
                </div>
                <Progress
                  percent={10}
                  strokeColor={"#F44336"}
                  size={[360, 30]}
                  showInfo={false}
                  strokeLinecap="square"
                />
              </div>
            </Flex>
          </div>
        </Container>
      </div>
      <section>
        <CardTable
          title="Task List"
          columns={columns}
          data={dataSource}
          buttonText="Export"
          icon={<GoTriangleDown className=" text-teal text-xl" />}
        />
      </section>
    </div>
  );
};

export default Task;
