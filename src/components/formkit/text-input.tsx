import BaseInput from "../base-components/base-input";

type TextInputProps = {
  label: string;
  value?: string;
  placeholder?: string;
};
const TextInput = ({ label, value, placeholder }: TextInputProps) => {
  return (
    <BaseInput inputLabel={label}>
      <input
        type="text"
        className="h-[44px] outline-none px-2 w-full"
        value={value}
        placeholder={placeholder}
      />
    </BaseInput>
  );
};

export default TextInput;
