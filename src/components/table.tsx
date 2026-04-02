import { ReactNode } from "react";
import { Table } from "antd";
import type { ColumnsType } from "antd/lib/table";

type DataTableProps<T> = {
  data: T[];
  columns: ColumnsType<T>;
};

const DataTable = <T extends Record<string, ReactNode>>({
  data,
  columns,
}: DataTableProps<T>) => {
  return (
    <div className="outlet-table" style={{ width: "100%", overflowX: "auto" }}>
      <Table
        dataSource={data}
        columns={columns}
        scroll={{ x: "max-content" }}
      />
    </div>
  );
};

export default DataTable;
