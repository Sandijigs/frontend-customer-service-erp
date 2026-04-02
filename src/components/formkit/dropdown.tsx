import BaseInput from "../base-components/base-input";

type DropdownProps = {
  label: string;
  options: string[];
  style?: string;
};
const Dropdown = ({ label, options, style }: DropdownProps) => {
  return (
    <BaseInput inputLabel={label}>
      <select className={`h-[44px] outline-none px-2 ${style}`}>
        {options?.map((value) => (
          <option value={value}>{value}</option>
        ))}
      </select>
    </BaseInput>
  );
};

export default Dropdown;
