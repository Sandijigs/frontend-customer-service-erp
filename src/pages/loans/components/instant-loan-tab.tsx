import Container from "@/components/container";
import EmptyTable from "@/components/empty-table";

import RecentTaskSearch from "@/components/card-components/recent-task-search";
// import DataTable from "@/components/table";

// const columns = [
//   {
//     title: "Name",
//     dataIndex: "name",
//     key: "name",
//   },
//   {
//     title: "Age",
//     dataIndex: "age",
//     key: "age",
//   },
//   {
//     title: "Address",
//     dataIndex: "address",
//     key: "address",
//   },
// ];

// const dataSource: { [key: string]: string }[] = [];

const InstantLoanTab = () => {
  return (
    <Container style="mt-[20px] w-full px-5">
      <div className="flex justify-between items-center px-10 mt-5">
        <p className="font-bold text-black text-14">Instant Loans</p>
        <p className="text-14 text-orange font-bold pr-5">View All</p>
      </div>
      <div className=" px-5">
        <RecentTaskSearch />
      </div>
      <div className="mt-[20px]">
        {/* <DataTable data={dataSource} columns={columns} /> */}
        <EmptyTable
          headers={[
            "S/N",
            "Customer Name",
            "Customer Type",
            "Customer ID",
            "Loan Date",
            "Loan ID",
          ]}
        >
          <p className="text-center text-12 font-bold py-20">
            There are no Loans at this time
          </p>
        </EmptyTable>
      </div>
    </Container>
  );
};

export default InstantLoanTab;
