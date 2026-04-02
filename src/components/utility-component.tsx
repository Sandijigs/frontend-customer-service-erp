import { useState } from "react";
import BaseButton from "@/components/base-components/base-button";
import Container from "@/components/container";
import RadioButton from "@/components/formkit/radio-button";
import SearchInput from "@/components/formkit/search-input";
import { Radio, RadioChangeEvent } from "antd";
import { CaretDownOutlined } from "@ant-design/icons";

import EmptyTable from "@/components/empty-table";

function UtilityComponent() {
  const [value, setValue] = useState(1);

  const onChange = (e: RadioChangeEvent) => {
    console.log("radio checked", e.target.value);
    setValue(e.target.value);
  };
  <Container style="mt-[20px] ml-[31px] w-[93%]">
    <div className="flex justify-between items-center">
      <div className="flex gap-[10px]">
        <Radio.Group onChange={onChange} value={value}>
          <RadioButton value={1}>
            <p className="text-[10px] font-bold">Export Data for this page</p>
          </RadioButton>
          <RadioButton value={2}>
            <p className="text-[10px] font-bold">Export selected Items</p>
          </RadioButton>
          <RadioButton value={3}>
            <p className="text-[10px] font-bold">Export All Data</p>
          </RadioButton>
        </Radio.Group>
      </div>
      <BaseButton style="flex hover:border-teal w-[179] h-[40px] border border-teal items-center justify-center bg-transparent">
        <p className="text-14 font-bold text-teal pr-2">EXPORT</p>
        <CaretDownOutlined style={{ color: "#2BD9C7" }} />
      </BaseButton>
    </div>
    <div className="flex items-center mt-[20px] gap-[18px]">
      <BaseButton style="flex hover:border-none w-[133px] h-[40px] items-center justify-center bg-orange">
        <p className="text-14 text-white font-bold pr-2">FILTER</p>
        <CaretDownOutlined style={{ color: "#ffffff" }} />
      </BaseButton>
      <SearchInput
        style="w-[777px]"
        placeholder="customer name and ID , Loan ID, Email, Phone number"
      />
    </div>
    <div className="mt-[20px]">
      {/* <DataTable data={dataSource} columns={columns} /> */}
      <EmptyTable
        headers={[
          "S/N",
          "Name",
          "Account No",
          "Relationship Length",
          "Scheme Code",
          "Last Salary Date",
        ]}
      >
        <p className="text-center text-12 font-bold py-20">
          There are no matured investments at this time
        </p>
      </EmptyTable>
    </div>
  </Container>;
}

export default UtilityComponent;
