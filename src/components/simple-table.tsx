interface SimpleTableType {
  data: { [key: string]: string }[];
  headerColor: string;
  position: number;
}

const SimpleTable = ({ data, headerColor, position }: SimpleTableType) => {
  // Extract column names from the data
  const columns = Object.keys(data[0]);

  return (
    <table className="min-w-full mt-3">
      <thead>
        <tr>
          {columns.map((column) => (
            <th
              key={column}
              className={`py-2 px-4 bg-[${headerColor}] h-[50px] font-sans font-medium text-14 text-[#7398B3]`}
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => (
          <tr key={index} className="">
            {columns.map((column) => (
              <td
                key={column}
                className={`w-[350px] py-2 font-sans font-semibold ${
                  item[column] === "Delinquent"
                    ? "text-red-500"
                    : item[column] === "Active"
                    ? "text-teal"
                    : "text-black"
                } text-14`}
                style={{ position: "relative", left: position }}
              >
                {item[column]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SimpleTable;
