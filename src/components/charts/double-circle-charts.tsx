/* eslint-disable @typescript-eslint/no-explicit-any */
// import { SVGProps } from "react";
import { PieChart, Pie, Label } from "recharts";

const SAMPLEA_DATA = [{ name: "disbursed", value: 100 }];

interface GrowthChartLineProps {
  width: number;
  height: number;
}
interface CustomLabelProps {
  viewBox?: any;
  header: string;
}

const CustomLabelLarge = ({ viewBox, header = "" }: CustomLabelProps) => {
  if (!viewBox) {
    return null;
  }

  const { cx, cy } = viewBox;
  return (
    <>
      <text x={cx - 20} y={cy - 0}>
        <tspan
          style={{
            fontWeight: "bold",
            fontSize: "20px",
            lineHeight: "14px",
            fill: "#F9FDFF",
          }}
        >
          {header}
        </tspan>
      </text>
    </>
  );
};

const CustomLabelSmall = ({ viewBox, header = "" }: CustomLabelProps) => {
  if (!viewBox) {
    return null;
  }
  const { cx, cy } = viewBox;
  return (
    <>
      <text x={cx - 6} y={cy - 0}>
        <tspan
          style={{
            fontSize: "14px",
            lineHeight: "14px",
            fill: "#F9FDFF",
          }}
        >
          {header}
        </tspan>
      </text>
    </>
  );
};

export const DoubleCirle = ({
  width = 600,
  height = 400,
}: GrowthChartLineProps) => {
  return (
    <PieChart
      width={width}
      height={height}
      margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
    >
      <Pie
        data={SAMPLEA_DATA}
        cx={"40%"}
        innerRadius={0}
        outerRadius={88}
        endAngle={360}
        fill="#4A3AFF"
        paddingAngle={0}
        dataKey="value"
      >
        <Label position="center" content={<CustomLabelLarge header="70%" />} />
      </Pie>
      <Pie
        data={SAMPLEA_DATA}
        cx={"75%"}
        cy={"40%"}
        innerRadius={0}
        outerRadius={55}
        endAngle={360}
        fill="#C893FD"
        dataKey="value"
        paddingAngle={0}
        strokeWidth={3}
      >
        <Label position="center" content={<CustomLabelSmall header="30%" />} />
      </Pie>
    </PieChart>
  );
};

export default DoubleCirle;
