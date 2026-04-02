/* eslint-disable @typescript-eslint/no-explicit-any */
// import { SVGProps, useState } from "react";
import { useState } from "react";
import {
  Cell,
  PieChart,
  Pie,
  Tooltip,
  Label,
  // YAxis,
  // CartesianGrid,
} from "recharts";

const SAMPLEA_DATA = [
  { name: "disbursed", value: 3500000 },
  { name: "awaiting", value: 5500000 },
];

interface GrowthChartLineProps {
  width?: number;
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
  disbursed?: string;
  awaiting?: string;
  caption?: string;
  total?: string;
  fillColor: string;
  fontSize: string;
  xPosition?: number;
  yPosition?: number;
}
interface CustomLabelProps {
  fillColor: string;
  fontSize: string;
  caption?: string;
  total?: string;
  viewBox?: any;
  xPosition?: number;
  yPosition?: number;
}

const CustomLabel = ({
  viewBox,
  caption,
  total,
  fillColor,
  fontSize,
  xPosition,
  yPosition,
}: CustomLabelProps) => {
  if (!viewBox) {
    return null;
  }
  const { cx, cy } = viewBox;

  const adjustedXPosition = xPosition !== undefined ? xPosition : 0;
  const adjustedYPosition = yPosition !== undefined ? yPosition : 0;

  return (
    <>
      <text x={cx - 45} y={cy - 5}>
        <tspan
          style={{
            fontWeight: "bold",
            fontSize: fontSize,
            lineHeight: "24px",
            fontFamily: "sans-serif",
            fill: fillColor,
          }}
        >
          {total}
        </tspan>
      </text>
      <text x={cx - adjustedXPosition} y={cy + adjustedYPosition}>
        <tspan
          style={{
            fontWeight: "bold",
            fontSize: fontSize,
            lineHeight: "24px",
            fill: fillColor,
            fontFamily: "sans-serif",
          }}
        >
          {caption}
        </tspan>
      </text>
    </>
  );
};

const PieChartComponent = ({
  width,
  height,
  innerRadius,
  outerRadius,
  disbursed,
  awaiting,
  caption,
  total,
  fillColor,
  fontSize,
  xPosition,
  yPosition,
}: GrowthChartLineProps) => {
  const [tooltipActive, setToolTipActive] = useState(true);
  const COLORS: Record<string, string> = {
    disbursed: disbursed || "",
    awaiting: awaiting || "",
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
        // paddingAngle={20}
        dataKey="value"
      >
        {SAMPLEA_DATA.map((entry, index) => (
          <Cell
            key={`cell-${index}`}
            className="cursor-pointer"
            fill={COLORS[entry.name]}
            stroke={COLORS[entry.name]}
            strokeWidth={5}
            onMouseEnter={() => setToolTipActive(true)}
            onMouseLeave={() => setToolTipActive(false)}
          />
        ))}
        <Label
          position="center"
          content={
            <CustomLabel
              caption={caption}
              total={total}
              fillColor={fillColor}
              fontSize={fontSize}
              xPosition={xPosition}
              yPosition={yPosition}
            />
          }
        />
      </Pie>
    </PieChart>
  );
};

export default PieChartComponent;
