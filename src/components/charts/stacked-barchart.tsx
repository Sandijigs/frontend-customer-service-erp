import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Rectangle,
} from "recharts";

interface ChartData {
  month?: string;
  uv?: number;
  pv?: number;
  amt?: number;
  rv?: number;
}
const COLORS = {
  lightPurple: "#F2f2F1",
  lightPurpleActive: "#FF660A",
};
interface BaseSingleBarChartProps {
  height?: number;
  color?: keyof typeof COLORS;
  activeColor?: keyof typeof COLORS;
  legend?: string;
  width?: number;
  yAxisWidth?: number;
  yAxisMargin?: number;
  barSize?: number;
  dataKey?: string;
  dataArray?: Record<string, unknown>[];
}

const data: ChartData[] = [
  { month: "Jan", uv: 5000, pv: 5000, amt: 6000, rv: 5000 },
  { month: "Feb", uv: 5000, pv: 5000, amt: 6000, rv: 5000 },
  { month: "Mar", uv: 5000, pv: 5000, amt: 6000, rv: 5000 },
  { month: "Apr", uv: 5000, pv: 5000, amt: 6000, rv: 5000 },
  { month: "May", uv: 5000, pv: 5000, amt: 6000, rv: 5000 },
  { month: "Jun", uv: 5000, pv: 5000, amt: 6000, rv: 5000 },
  { month: "Jul", uv: 5000, pv: 5000, amt: 6000, rv: 5000 },
  { month: "Aug", uv: 5000, pv: 5000, amt: 6000, rv: 5000 },
  { month: "Sep", uv: 5000, pv: 5000, amt: 6000, rv: 5000 },
  { month: "Oct", uv: 5000, pv: 5000, amt: 6000, rv: 5000 },
  { month: "Nov", uv: 5000, pv: 5000, amt: 6000, rv: 5000 },
  { month: "Dec", uv: 5000, pv: 5000, amt: 6000, rv: 5000 },
];

const StackedBar = ({
  height = 400,

  legend = "",
}: BaseSingleBarChartProps) => {
  const [tooltipActive] = useState(true);
  const formatYAxisLabel = (value: number): string => {
    return value >= 1000 ? `${value / 1000}K` : `${value}`;
  };
  return (
    <ResponsiveContainer width={"100%"} height={height}>
      <BarChart data={data}>
        <CartesianGrid
          vertical={false}
          horizontal={true}
          strokeDasharray={"3 3"}
        />
        <YAxis
          fontSize={12}
          fontWeight="500"
          width={35}
          tickFormatter={formatYAxisLabel}
        />
        <XAxis
          fontSize={12}
          fontWeight="500"
          dataKey="month"
          minTickGap={10}
          tickLine={false}
          axisLine={{ stroke: "#E5E5EF" }}
          tickMargin={15}
          stroke="#002639"
        />
        <Tooltip active={tooltipActive} cursor={false} />
        <Bar
          dataKey="pv"
          name={legend}
          stroke={"#4D4D97"}
          fill={"#4D4D97"}
          strokeLinecap="round"
          strokeLinejoin="round"
          barSize={5}
          stackId="a"
          maxBarSize={30}
          strokeWidth={2}
          activeBar={<Rectangle fill={"#4D4D97"} stroke={"#4D4D97"} />}
          className="cursor-pointer"
        />
        <Bar
          dataKey="uv"
          name={legend}
          stroke={"#E5E5EF"}
          fill={"#E5E5EF"}
          strokeLinecap="round"
          strokeLinejoin="round"
          barSize={5}
          stackId="a"
          maxBarSize={30}
          strokeWidth={2}
          activeBar={<Rectangle fill={"#E5E5EF"} stroke={"#E5E5EF"} />}
          className="cursor-pointer"
        />
        <Bar
          dataKey="rv"
          name={legend}
          stroke={"#B2B2F5"}
          fill={"#B2B2F5"}
          strokeLinecap="round"
          strokeLinejoin="round"
          barSize={5}
          stackId="a"
          maxBarSize={30}
          strokeWidth={2}
          activeBar={<Rectangle fill={"#B2B2F5"} stroke={"#B2B2F5"} />}
          className="cursor-pointer"
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default StackedBar;
