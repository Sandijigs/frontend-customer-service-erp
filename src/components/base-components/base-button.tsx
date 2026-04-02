import { ReactNode } from "react";

type BaseButtonProps = {
  children: ReactNode;
  style?: string;
  disabled?: boolean; // Add a disabled prop
  onclick?: () => void;
};

const BaseButton = ({
  children,
  style,
  disabled,
  onclick,
}: BaseButtonProps) => {
  return (
    <button
      className={`rounded-md  ${style}`}
      disabled={disabled}
      onClick={onclick}
    >
      {children}
    </button>
  );
};

export default BaseButton;
