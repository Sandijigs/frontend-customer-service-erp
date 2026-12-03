import { useState } from "react";
import {
  BarChart,
  Bar,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  Rectangle,
  ResponsiveContainer,
} from "recharts";
const formatYAxisLabel = (value: number) => {
  return `${value / 1000}K`;
};

const SAMPLEA_DATA = [
  { month: "Monday", green: 1000 },
  { month: "Tuesday", green: 2000 },
  { month: "Wednesday", green: 3000 },
  { month: "Thursday", green: 4000 },
  { month: "Friday", green: 3000 },
  { month: "Saturday", green: 1000 },
  { month: "Sunday", green: 1000 },
];

const COLORS = {
  lightPurple: "#F2f2F1",
  lightPurpleActive: "#FF660A",
};

interface BaseSingleBarChartProps {
  height: number;
  color: keyof typeof COLORS;
  activeColor: keyof typeof COLORS;
  legend?: string;
  width?: number;
  yAxisWidth?: number;
  yAxisMargin?: number;
  barSize?: number;
  dataKey?: string;
  dataArray?: Record<string, unknown>[];
}

const BarChartComponent = ({
  height,
  dataArray = SAMPLEA_DATA,
  color,
  activeColor,
  legend = "",
  dataKey = "green",
}: BaseSingleBarChartProps) => {
  const [tooltipActive] = useState(true);
  return (
    <ResponsiveContainer width={"100%"} height={height}>
      <BarChart data={dataArray}>
        <CartesianGrid
          vertical={false}
          horizontal={true}
          strokeDasharray={"3 3"}
        />
        <YAxis
          fontSize={12}
          fontWeight="500"
          tickMargin={10}
          width={35}
          tickLine={false}
          axisLine={false}
          stroke="#7398B3"
          tickFormatter={formatYAxisLabel}
          domain={[0, "dataMax"]} // Set the domain to ensure ticks are at 1k intervals
        />
        <XAxis
          fontSize={12}
          fontWeight="500"
          dataKey="month"
          minTickGap={10}
          tickLine={false}
          axisLine={{ stroke: "#E5E5EF" }}
          // tickSize={10}
          tickMargin={15}
          stroke="#002639"
        />
        <Tooltip active={tooltipActive} cursor={false} />
        <Bar
          dataKey={dataKey}
          name={legend}
          stroke={COLORS[color]}
          fill={COLORS[color]}
          strokeLinecap="round"
          strokeLinejoin="round"
          barSize={50}
          maxBarSize={30}
          strokeWidth={5}
          activeBar={
            <Rectangle
              fill={COLORS[activeColor]}
              stroke={COLORS[activeColor]}
            />
          }
          className="cursor-pointer"
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartComponent;
