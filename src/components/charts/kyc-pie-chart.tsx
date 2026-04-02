/* eslint-disable @typescript-eslint/no-explicit-any */
// import { SVGProps, useState } from "react";
import { useState } from "react";
import {
  // RadialBarChart,
  // RadialBar,
  Cell,
  PieChart,
  Pie,
  Tooltip,
  Label,
  // YAxis,
  // CartesianGrid,
} from "recharts";

const SAMPLEA_DATA = [
  { name: "disbursed", value: 3 },
  { name: "awaiting", value: 7 },
];

interface GrowthChartLineProps {
  width: number;
  height: number;
  header: string;
  disbursed: string;
  awaiting: string;
}
interface CustomLabelProps {
  viewBox?: any;
  header: string;
}

const CustomLabel = ({ viewBox, header }: CustomLabelProps) => {
  if (!viewBox) {
    return null;
  }

  const { cx, cy } = viewBox;
  return (
    <>
      <text x={cx - 40} y={cy + 15}>
        <tspan
          style={{
            fontWeight: "bold",
            fontSize: "42px",
            lineHeight: "24px",
            fill: "#292D30",
          }}
        >
          {header}
        </tspan>
      </text>
    </>
  );
};

const KYCPieChart = ({
  width,
  height,
  header,
  disbursed,
  awaiting,
}: GrowthChartLineProps) => {
  const [tooltipActive, setToolTipActive] = useState(true);
  const COLORS: Record<string, string> = {
    disbursed,
    awaiting,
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
        innerRadius={99}
        outerRadius={100}
        paddingAngle={10}
        dataKey="value"
        cornerRadius={10}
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
        <Label position="center" content={<CustomLabel header={header} />} />
      </Pie>
    </PieChart>
  );
};

export default KYCPieChart;
