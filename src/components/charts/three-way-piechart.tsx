/* eslint-disable @typescript-eslint/no-explicit-any */
// import { SVGProps, useState } from "react";
import { useState } from "react";
import {
  Cell,
  PieChart,
  Pie,
  Tooltip,

  // YAxis,
  // CartesianGrid,
} from "recharts";

const SAMPLEA_DATA = [
  { name: "Flexi Investment", value: 4500 },
  { name: "Fixed Investment", value: 3500 },
  { name: "Target Investment", value: 2500 },
];

// interface DotProps extends SVGProps<SVGElement> {
//   value: number | string;
//   // not a number in svg world but a number in rechart
//   cx: number;
//   cy: number;
// }

interface GrowthChartLineProps {
  width?: number;
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
}

const ThreePieChartComponent = ({
  width,
  height,
  innerRadius,
  outerRadius,
}: GrowthChartLineProps) => {
  const [tooltipActive, setToolTipActive] = useState(true);
  const COLORS: Record<string, string> = {
    "Flexi Investment": "#962EFF",
    "Fixed Investment": "#C6D2FD",
    "Target Investment": "#4A3AFF",
  };

  return (
    <PieChart width={width} height={height} data={SAMPLEA_DATA}>
      <Tooltip
        active={tooltipActive}
        formatter={() => "alt"}
        cursor={false}
        content={({ active, payload }) => {
          if (active && payload && payload.length) {
            return (
              <div style={{ backgroundColor: "white", padding: 12 }}>
                <p style={{ color: "black" }}>
                  {payload ? `${payload[0].value}` : ""}
                </p>
              </div>
            );
          }

          return null;
        }}
      />
      <Pie
        data={SAMPLEA_DATA}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        fill="#8884d8"
        paddingAngle={6}
        dataKey="value"
      >
        {SAMPLEA_DATA.map((entry, index) => (
          <Cell
            key={`cell-${index}`}
            className="cursor-pointer"
            fill={COLORS[entry.name]}
            stroke={COLORS[entry.name]}
            strokeWidth={20}
            onMouseEnter={() => setToolTipActive(true)}
            onMouseLeave={() => setToolTipActive(false)}
          />
        ))}
      </Pie>
    </PieChart>
  );
};

export default ThreePieChartComponent;
