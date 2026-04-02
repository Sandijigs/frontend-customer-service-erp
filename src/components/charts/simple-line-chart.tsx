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
  { month: "Jan", red: 400, purple: 700, lilac: 100 },
  { month: "Feb", red: 140, purple: 860, lilac: 900 },
  { month: "Mar", red: 600, purple: 510, lilac: 400 },
  { month: "Apr", red: 500, purple: 240, lilac: 600 },
  { month: "May", red: 400, purple: 560, lilac: 500 },
  { month: "Jun", red: 300, purple: 620, lilac: 900 },
  { month: "Jul", red: 200, purple: 700, lilac: 700 },
  { month: "Aug", red: 820, purple: 650, lilac: 300 },
  { month: "Sep", red: 200, purple: 480, lilac: 900 },
  { month: "Oct", red: 900, purple: 620, lilac: 200 },
  { month: "Nov", red: 15, purple: 410, lilac: 100 },
  { month: "Dec", red: 800, purple: 300, lilac: 10 },
];

const CustomDot = ({
  cx,
  cy,
  stroke,
  strokeWidth,
}: {
  cx?: number;
  cy?: number;
  stroke?: string;
  strokeWidth?: number;
  value?: number;
}) => (
  <g>
    <circle
      cx={cx}
      cy={cy}
      r={6}
      stroke={stroke}
      strokeWidth={strokeWidth}
      fill="#fff"
    />
  </g>
);

interface RevenueGrowthChartProps {
  height: number;
  lineOneColor?: string;
  lineTwoColor?: string;
  lineThreeColor?: string;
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

const SimpleLineChart = ({
  height,
  lineOneColor,
  lineTwoColor,
  lineThreeColor,
  legendOne = "",
  legendTwo = "",
  legendThree = "",
  dataKeyOne = "red",
  dataKeyTwo = "purple",
  dataKeyThree = "lilac",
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
        />
        <Tooltip />
        <Line
          type="linear"
          name={legendOne}
          dataKey={dataKeyOne}
          fill={`${lineOneColor}`}
          stroke={`${lineOneColor}`}
          filter="url(#shadowFilterB)"
          strokeWidth={2}
          dot={<CustomDot />}
        />
        <Line
          type="linear"
          name={legendTwo}
          dataKey={dataKeyTwo}
          fill={`${lineTwoColor}`}
          stroke={`${lineTwoColor}`}
          filter="url(#shadowFilterB)"
          strokeWidth={2}
          dot={<CustomDot />}
        />
        <Line
          type="linear"
          name={legendThree}
          dataKey={dataKeyThree}
          fill={`${lineThreeColor}`}
          stroke={`${lineThreeColor}`}
          filter="url(#shadowFilterB)"
          strokeWidth={2}
          dot={<CustomDot />}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export default SimpleLineChart;
