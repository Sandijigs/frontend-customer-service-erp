/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  // Dot,
} from "recharts";

const data = [
  {
    name: "Monday",
    customers: 300,
  },
  {
    name: "Tuesday",
    customers: 500,
  },
  {
    name: "Wenesday",
    customers: 320,
  },
  {
    name: "Thursday",
    customers: 500,
  },
  {
    name: "Friday",
    customers: 400,
  },
  {
    name: "Saturday",
    customers: 550,
  },
  {
    name: "Sunday",
    customers: 250,
  },
];

const CustomTooltip = ({
  active,
  payload,
}: {
  active: boolean;
  payload?: Array<{ name: string; value: number }>;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className=" bg-black rounded-lg relative bottom-10">
        <div className="p-2 flex space-x-1 font-sans font-medium text-white text-12">
          <p>{payload[0].value}</p>
          <p> {payload[0].name}</p>
        </div>
      </div>
    );
  }

  return null;
};

// const CustomDot = (props: any) => {
//   const { cx, cy, stroke, fill } = props;

//   return (
//     <Dot
//       cx={cx}
//       cy={cy}
//       r={6}
//       stroke={stroke}
//       fill={fill}
//       strokeWidth={2}
//       className="custom-dot"
//     />
//   );
// };

const AreaChartComponent = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const customXAxisTick = (props: any) => {
    const { x, y, payload } = props;

    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={0}
          y={0}
          dy={16}
          //   textAnchor="end"
          fill="#7398b3bf" // Set the fill color
          fontSize={12} // Set the font size
          fontFamily="arial"

          //   transform="rotate(-45)" // Rotate the text if needed
        >
          {payload.value}
        </text>
      </g>
    );
  };

  return (
    <ResponsiveContainer width="100%" height="90%">
      <AreaChart
        width={600}
        height={400}
        data={data}
        margin={{
          left: 0,
          right: 0,
          bottom: 0,
        }}
      >
        <defs>
          <linearGradient id="colorcustomers" x1="0" y1="0" x2="0" y2="1">
            <stop offset="15%" stopColor="#29D3C2" stopOpacity={0.4} />
            <stop offset="85%" stopColor="#29D3C2" stopOpacity={0.01} />
            <stop offset="85%" stopColor="#29D3C2" stopOpacity={0} />
          </linearGradient>
          {/* Define gradient for cursor */}
          <linearGradient id="cursorGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#29D3C2" />
            <stop offset="100%" stopColor="#4FB3BF" />
          </linearGradient>
        </defs>

        <XAxis
          dataKey="name"
          tick={customXAxisTick} // Use the custom tick element
          tickLine={false}
          interval={0}
          padding={{ left: 0, right: 50 }}
        />
        <YAxis tick={false} axisLine={false} />
        {/* <Tooltip /> */}
        <Tooltip content={<CustomTooltip active={true} />} />
        {/* <Tooltip
        
          cursor={{
            stroke: "#29D3C2",
            strokeWidth: 35,
          }} // Customize cursor
          content={<CustomTooltip active={true} />}
        >
          <CustomDot />
        </Tooltip> */}

        <Area
          type="monotone"
          dataKey="customers"
          stroke="#29D3C2"
          strokeWidth={5}
          fillOpacity={1}
          fill="url(#colorcustomers)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default AreaChartComponent;
