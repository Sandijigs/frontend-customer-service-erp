import { SVGProps, useState } from "react";
import {
  ComposedChart,
  Line,
  Area,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Legend,
} from "recharts";

const SAMPLEA_DATA = [
  { month: "", green: 78, purple: 9, red: 19, blue: 40 },
  { month: "Jan", green: 10, purple: 10, red: 20, blue: 76 },
  { month: "Feb", green: 24, purple: 34, red: 14, blue: 86 },
  { month: "Mar", green: 68, purple: 48, red: 68, blue: 51 },
  { month: "Apr", green: 70, purple: 70, red: 50, blue: 24 },
  { month: "May", green: 35, purple: 75, red: 45, blue: 56 },
  { month: "Jun", green: 16, purple: 86, red: 36, blue: 62 },
  { month: "Jul", green: 74, purple: 64, red: 24, blue: 70 },
  { month: "Aug", green: 42, purple: 72, red: 82, blue: 65 },
  { month: "Sep", green: 25, purple: 45, red: 55, blue: 48 },
  { month: "Oct", green: 81, purple: 21, red: 31, blue: 62 },
  { month: "Nov", green: 65, purple: 5, red: 15, blue: 41 },
  { month: "Dec", green: 28, purple: 4, red: 18, blue: 30 },
];

const COLORS = {
  red: "multiChartRed",
  purple: "multiChartPurple",
  green: "multiChartGreen",
  blue: "multiChartBlue",
  areaBlue: "multiChartAreaBlue",
};

interface DotProps extends SVGProps<SVGElement> {
  value: number | string;
  // not a number in svg world but a number in rechart
  cx: number;
  cy: number;
}

const CustomDot = ({ cx, cy, onPointerEnter, onPointerLeave }: DotProps) => {
  return (
    <svg
      x={cx - 35} // adjust x and y so the imaginary box is centered and not at the edge start position of cx cy
      y={cy - 35}
      width="70"
      height="70"
      viewBox="0 0 70 70"
      preserveAspectRatio="none"
      overflow={"visible"}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="28"
        y="28"
        width="14"
        height="14"
        rx="7"
        fill="#58CD91"
        stroke="white"
        strokeWidth="2"
      />
      <rect
        x="21"
        y="21"
        width="28"
        height="28"
        rx="14"
        fill="#58CD91"
        fillOpacity="0.3"
      />
    </svg>
  );
};

interface RevenueGrowthChartProps {
  height: number;
  lineOneColor: keyof typeof COLORS;
  lineTwoColor: keyof typeof COLORS;
  lineThreeColor: keyof typeof COLORS;
  areaLineColor: keyof typeof COLORS;
  lineFourColor: keyof typeof COLORS;
  legendOne?: string;
  legendTwo?: string;
  legendThree?: string;
  legendArea?: string;
  width?: number;
  dataKeyOne?: string;
  dataKeyTwo?: string;
  dataKeyThree?: string;
  dataKeyArea?: string;
  dataArray?: Record<string, unknown>[];
}

export const BaseMultilineAndAreaChart = ({
  height = 400,
  lineOneColor,
  lineTwoColor,
  lineThreeColor,
  lineFourColor,
  areaLineColor,
  legendOne = "",
  legendTwo = "",
  legendThree = "",
  legendArea = "",
  dataKeyOne = "green",
  dataKeyTwo = "red",
  dataKeyThree = "purple",
  dataKeyArea = "blue",
  dataArray = SAMPLEA_DATA,
}: RevenueGrowthChartProps) => {
  const [tooltipActive, setToolTipActive] = useState(true);
  const [activeRefLine] = useState("");

  return (
    <ResponsiveContainer width={"100%"} height={height}>
      <ComposedChart data={dataArray}>
        {/* horizontals */}
        <defs>
          <filter id="shadowFilterB" colorInterpolationFilters="sRGB">
            <feDropShadow
              dx="0"
              dy="4"
              stdDeviation="8"
              floodOpacity="0.3"
              floodColor={"#000000"}
            />
          </filter>
          <linearGradient id="multiChartGreen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34DC4F" stopOpacity={1} />
            <stop offset="80%" stopColor="#34DC4F" stopOpacity={0.8} />
            <stop offset="100%" stopColor="#34DC4F" stopOpacity={0.2} />
          </linearGradient>
          <linearGradient id="multiChartRed" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#DC3434" stopOpacity={1} />
            <stop offset="80%" stopColor="#DC3434" stopOpacity={0.8} />
            <stop offset="100%" stopColor="#DC3434" stopOpacity={0.2} />
          </linearGradient>
          <linearGradient id="multiChartPurple" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A634DC" stopOpacity={1} />
            <stop offset="80%" stopColor="#A634DC" stopOpacity={0.8} />
            <stop offset="100%" stopColor="#A634DC" stopOpacity={0.2} />
          </linearGradient>
          <linearGradient id="multiChartBlue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#04BEFE" stopOpacity={1} />
            <stop offset="80%" stopColor="#04BEFE" stopOpacity={0.8} />
            <stop offset="100%" stopColor="#04BEFE" stopOpacity={0.2} />
          </linearGradient>
          <linearGradient id="multiChartAreaBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="40%" stopColor="#BEF3FF6B" stopOpacity={1} />
            <stop offset="100%" stopColor="#42DCFE00" stopOpacity={1} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray={"3 3"} />
        <XAxis
          dataKey="month"
          fontSize={12}
          fontWeight={"700"}
          tickMargin={15}
          minTickGap={10}
          tickLine={false}
          axisLine={{ stroke: "#E5E5EF" }}
          stroke="#828282"
          className="cursor-pointer"
        />
        <YAxis
          width={30}
          fontSize={12}
          fontWeight={"700"}
          tickMargin={5}
          tickLine={false}
          axisLine={false}
          stroke="#7398B3"
          tickFormatter={(val) => `${val}%`}
        />
        <Tooltip active={tooltipActive} />
        <Line
          type="natural"
          name={legendOne}
          dataKey={dataKeyOne}
          fill={`url(#${COLORS[lineOneColor]})`}
          stroke={`url(#${COLORS[lineOneColor]})`}
          filter="url(#shadowFilterB)"
          strokeWidth={4}
          dot={false}
        />
        <Line
          type="natural"
          name={legendTwo}
          dataKey={dataKeyTwo}
          fill={`url(#${COLORS[lineTwoColor]})`}
          stroke={`url(#${COLORS[lineTwoColor]})`}
          filter="url(#shadowFilterB)"
          strokeWidth={4}
          dot={false}
        />
        <Line
          type="natural"
          name={legendThree}
          dataKey={dataKeyThree}
          fill={`url(#${COLORS[lineThreeColor]})`}
          stroke={`url(#${COLORS[lineThreeColor]})`}
          filter="url(#shadowFilterB)"
          strokeWidth={4}
          dot={false}
        />
        <Area
          type="natural"
          name={legendArea}
          dataKey={dataKeyArea}
          fill={`url(#${COLORS[areaLineColor]})`}
          stroke={`url(#${COLORS[lineFourColor]})`}
          strokeWidth={4}
          activeDot={(props: DotProps) => (
            <CustomDot
              {...props}
              r={6}
              stroke="white"
              strokeWidth={4}
              fill="#4EE065"
              onPointerEnter={() => setToolTipActive(true)}
              onPointerLeave={() => setToolTipActive(false)}
            />
          )}
        />
        {legendOne || legendTwo || legendThree || legendArea ? (
          <Legend
            height={62}
            iconSize={8}
            align="right"
            verticalAlign="top"
            iconType="square"
            formatter={(value: string) => {
              return <span className="text-sm/6 text-grey">{value}</span>;
            }}
          />
        ) : null}
        {activeRefLine ? (
          <ReferenceLine
            x={activeRefLine}
            stroke="#4EE065"
            strokeWidth={60}
            strokeOpacity={0.3}
          />
        ) : null}
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export default BaseMultilineAndAreaChart;
