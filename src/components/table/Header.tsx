interface HeaderProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  headers: any[];
  bg: string;
}

const TableHeader = ({ headers, bg }: HeaderProps) => {
  return (
    <thead className="bg-[#fff]">
      <tr>
        {headers.map((item) => (
          <th
            scope="col"
            className={`px-6 py-[18px] text-[12px] font-bold text-left  text-[#919191] font-inter ${
              item &&
              "hidden md:table-cell lg:table-cell xl:table-cell 2xl:table-cell"
            }`}
            key={item.id}
            style={{
              backgroundColor: bg,
            }}
          >
            {item.title}
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;
