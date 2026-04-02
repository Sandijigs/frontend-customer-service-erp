import BaseButton from "@/components/base-components/base-button";
import Container from "@/components/container";
import EmptyTable from "@/components/empty-table";
import SearchInput from "@/components/formkit/search-input";
// import DataTable from "@/components/table";
import { CaretDownOutlined } from "@ant-design/icons";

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

const Campaign = () => {
  return (
    <div className="w-[90%] ml-[31px]">
      <Container style="mt-[20px] ml-[31px] w-[92%]">
        <div className="flex justify-between items-center">
          <p className="font-bold text-black text-14">Campaign</p>
          <BaseButton style="flex hover:border-teal w-[119px] h-[40px] border border-teal items-center justify-center bg-transparent">
            <p className="text-14 font-bold text-teal pr-2">EXPORT</p>
            <CaretDownOutlined style={{ color: "#2BD9C7" }} />
          </BaseButton>
        </div>
        <div className="flex items-center mt-[20px] gap-[18px]">
          <BaseButton style="flex hover:border-none w-[133px] h-[40px] items-center justify-center bg-orange">
            <p className="text-14 text-white font-bold pr-2">FILTER</p>
            <CaretDownOutlined style={{ color: "#ffffff" }} />
          </BaseButton>
          <SearchInput style="w-[777px]" placeholder="Search" />
        </div>
        <div className="mt-[20px]">
          {/* <DataTable data={dataSource} columns={columns} /> */}
          <EmptyTable
            headers={[
              "S/N",
              "Start Date",
              "End Date",
              "Promo Name",
              "Product Type",
              "Categories",
            ]}
          >
            <p className="text-center text-12 font-bold py-20">
              Promos have not been created
            </p>
          </EmptyTable>
        </div>
      </Container>
    </div>
  );
};

export default Campaign;
