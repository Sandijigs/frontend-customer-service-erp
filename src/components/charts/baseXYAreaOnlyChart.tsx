import { SVGProps, useState } from "react";
import {
  AreaChart,
  Area,
  Tooltip,
  XAxis,
  YAxis,
  // CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const SAMPLEA_DATA = [
  { month: "Jan", blue: 60 },
  { month: "Feb", blue: 44 },
  { month: "Mar", blue: 58 },
  { month: "Apr", blue: 30 },
  { month: "May", blue: 55 },
  { month: "Jun", blue: 46 },
  { month: "Jul", blue: 44 },
  { month: "Aug", blue: 42 },
  { month: "Sep", blue: 55 },
  { month: "Oct", blue: 61 },
  { month: "Nov", blue: 55 },
  { month: "Dec", blue: 48 },
];

interface DotProps extends SVGProps<SVGElement> {
  // not a number in svg world but a number in rechart
  cx?: number;
  cy?: number;
}

const CustomDot = ({
  cx = 0,
  cy = 0,
  onPointerEnter,
  onPointerLeave,
  fill,
}: DotProps) => {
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
        fill={fill || "#58CD91"}
        stroke="white"
        strokeWidth="2"
      />
      <rect
        x="21"
        y="21"
        width="28"
        height="28"
        rx="14"
        fill={fill || "#58CD91"}
        fillOpacity="0.3"
      />
    </svg>
  );
};

interface BaseAreaOnlyChartProps {
  height: number;
  lineColor: keyof typeof COLORS;
  areaColor?: keyof typeof COLORS;
  legend?: string;
  width?: number;
  yAxisWidth?: number;
  yAxisMargin?: number;
  dataKey?: string;
  dataArray?: Record<string, unknown>[];
}

const COLORS = {
  cyan: "xyCyan",
  purple: "xyPurple",
  blue: "xyBlue",
  yellow: "xyYellow",
  orange: "xyOrange",
  slate: "xySlate",
  indigo: "xyIndigo",
  areaCyan: "xyAreaCyan",
  areaGreen: "xyAreaGreen",
  areaBlue: "xyAreaBlue",
  areaPurple: "xyAreaPurple",
  areaYellow: "xyAreaYellow",
};

export const BaseXYAreaOnlyChart = ({
  height = 400,
  yAxisWidth = 32,
  yAxisMargin = 2,
  lineColor,
  areaColor,
  legend = "",
  dataArray = SAMPLEA_DATA,
  dataKey = "blue",
}: BaseAreaOnlyChartProps) => {
  const [tooltipActive, setToolTipActive] = useState(true);
  return (
    <ResponsiveContainer width={"100%"} height={height}>
      <AreaChart data={dataArray}>
        <defs>
          {/* horizontal */}
          <linearGradient id="xyCyan" x1="0" y1="0" x2="1" y2="0">
            <stop offset="30%" stopColor="#2BD9C7" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#2BD9C7" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="xyPurple" x1="0" y1="0" x2="1" y2="0">
            <stop offset="30%" stopColor="#7F39FB" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#7F39FB" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="xyBlue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="30%" stopColor="#399EFB" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#399EFB" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="xyYellow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="30%" stopColor="#FF9800" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#FF9800" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="xyOrange" x1="0" y1="0" x2="1" y2="0">
            <stop offset="30%" stopColor="#FB6839" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#FB6839" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="xySlate" x1="0" y1="0" x2="1" y2="0">
            <stop offset="30%" stopColor="#625B71" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#625B71" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="xyIndigo" x1="0" y1="0" x2="1" y2="0">
            <stop offset="30%" stopColor="#D62BD9" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#D62BD9" stopOpacity={1} />
          </linearGradient>
          {/* vertical */}
          <linearGradient id="xyAreaCyan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="10%" stopColor="#61FCEC" stopOpacity={1} />
            <stop offset="50%" stopColor="#B6F3ED" stopOpacity={1} />
            <stop offset="70%" stopColor="#D1F0ED" stopOpacity={1} />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="xyAreaGreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="10%" stopColor="#61FC70" stopOpacity={1} />
            <stop offset="50%" stopColor="#B6F3C0" stopOpacity={1} />
            <stop offset="70%" stopColor="#D1F0D4" stopOpacity={1} />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="xyAreaBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="10%" stopColor="#DEEFFF" stopOpacity={1} />
            <stop offset="100%" stopColor="#F2E7FE00" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="xyAreaPurple" x1="0" y1="0" x2="0" y2="1">
            <stop offset="10%" stopColor="#F2E7FE" stopOpacity={1} />
            <stop offset="100%" stopColor="#F2E7FE00" stopOpacity={1} />
          </linearGradient>
          <linearGradient id="xyAreaYellow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="10%" stopColor="#FF9800" stopOpacity={1} />
            <stop offset="100%" stopColor="#FFFFFFE5" stopOpacity={1} />
          </linearGradient>
        </defs>
        {/* <CartesianGrid vertical={false} horizontal={true} strokeDasharray={'5 5'} /> */}
        <Area
          type="natural"
          name={legend}
          dataKey={dataKey}
          fill={areaColor ? `url(#${COLORS[areaColor]})` : "transparent"}
          stroke={`url(#${COLORS[lineColor]})`}
          strokeWidth={4}
          activeDot={
            <CustomDot
              r={6}
              stroke="white"
              strokeWidth={4}
              onPointerEnter={() => setToolTipActive(true)}
              onPointerLeave={() => setToolTipActive(false)}
            />
          }
        />
        <YAxis
          fontSize={12}
          fontWeight="500"
          tickMargin={yAxisMargin}
          width={yAxisWidth}
          tickLine={false}
          axisLine={false}
          stroke="#7398B3"
          tickFormatter={(val) => `${val}M`}
        />
        <XAxis
          dataKey="month"
          fontSize={12}
          fontWeight="400"
          tickMargin={16}
          tickLine={false}
          axisLine={false}
          stroke="#615E83"
        />
        <Tooltip active={tooltipActive} />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default BaseXYAreaOnlyChart;
