import {
  ComposedChart,
  Line,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const SAMPLEA_DATA = [
  { month: "Jan", red: 150, purple: 50 },
  { month: "Feb", red: 50, purple: 100 },
  { month: "Mar", red: 50, purple: 50 },
  { month: "Apr", red: 50, purple: 50 },
  { month: "May", red: 20, purple: 120 },
  { month: "Jun", red: 20, purple: 200 },
  { month: "Jul", red: 150, purple: 200 },
  { month: "Aug", red: 150, purple: 100 },
  { month: "Sep", red: 10, purple: 50 },
  { month: "Oct", red: 100, purple: 100 },
  { month: "Nov", red: 300, purple: 100 },
  { month: "Dec", red: 50, purple: 50 },
];

const COLORS = {
  red: "multiChartRed",
  purple: "multiChartPurple",
  areaBlue: "multiChartAreaBlue",
};

interface RevenueGrowthChartProps {
  height: number;
  lineOneColor: keyof typeof COLORS;
  lineTwoColor: keyof typeof COLORS;
  areaLineColor?: keyof typeof COLORS;
  legendOne?: string;
  legendTwo?: string;
  legendArea?: string;
  width?: number;
  dataKeyOne?: string;
  dataKeyTwo?: string;
  dataKeyArea?: string;
  dataArray?: Record<string, unknown>[];
}

const TwoLineChart = ({
  height = 400,
  lineOneColor,
  lineTwoColor,
  legendOne = "",
  legendTwo = "",
  dataKeyOne = "red",
  dataKeyTwo = "purple",
  dataArray = SAMPLEA_DATA,
}: RevenueGrowthChartProps) => {
  return (
    <ResponsiveContainer width={"100%"} height={height}>
      <ComposedChart data={dataArray}>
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
          width={50}
          fontSize={12}
          fontWeight={"700"}
          tickMargin={5}
          tickLine={false}
          axisLine={false}
          stroke="#7398B3"
          tickFormatter={(val) => `${val}K`}
          interval="preserveStart"
        />
        <Tooltip />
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
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export default TwoLineChart;
