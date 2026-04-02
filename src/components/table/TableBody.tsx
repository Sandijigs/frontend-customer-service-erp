import { useState } from "react";

interface BodyProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  bodyData: any[];
}

const TableBody = ({ bodyData }: BodyProps) => {
  const [menuOpenId, setMenuOpenId] = useState<null | number>(null);

  const toggleSelect = (id: number) => {
    if (menuOpenId === id) {
      setMenuOpenId(null);
    } else {
      setMenuOpenId(id);
    }
  };

  return (
    <>
      <tbody>
        {bodyData.map((data, index) => (
          <tr
            key={index}
            className={index % 2 === 0 ? "bg-[#F6F6F6]" : "bg-white"}
          >
            <td className={`px-6 py-[24px] text-[14px] font-normal`}>
              <div className={`flex items-center space-x-[5px]`}>
                <p>{data.currency}</p>
              </div>
            </td>
            <td className={`px-6 py-[24px] text-[14px] font-normal`}>
              {data.lower}
            </td>
            <td className={`px-6 py-[24px] text-[14px] font-normal`}>
              {data.upper}
            </td>
            <td
              className={`px-6 py-[24px] text-[14px] font-normal cursor-pointer underline`}
              onClick={() => {
                toggleSelect(data.id);
              }}
            >
              Image Here
            </td>
          </tr>
        ))}
      </tbody>
    </>
  );
};

export default TableBody;
