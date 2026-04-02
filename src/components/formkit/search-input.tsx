import { ReactNode } from "react";
import BaseInput from "../base-components/base-input";
// import searchIcon from "@assets/icons/search-icon.svg";

type SearchInputProps = {
  style?: string;
  placeholder?: string;
  label?: string;
  icon?: ReactNode;
  dropdownIcon?: ReactNode;
  onclick?: () => void;
  left?: string;
};
const SearchInput = ({
  style,
  placeholder,
  label,
  icon,
  dropdownIcon,

  onclick,
}: SearchInputProps) => {
  return (
    <BaseInput inputLabel={label}>
      {icon}
      <input
        className={` w-full h-[44px] outline-none px-2 ${style}  `}
        placeholder={placeholder}
      />
      <div className={`flex items-center `} onClick={onclick}>
        {dropdownIcon}
      </div>
    </BaseInput>
  );
};

export default SearchInput;
