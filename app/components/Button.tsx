'use client';
import clsx from 'clsx';
import { ClipLoader } from 'react-spinners';

interface ButtonProps {
  type?: 'button' | 'submit' | 'reset' | undefined;
  fullWidth?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
  secondary?: boolean;
  danger?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  type = 'button',
  fullWidth = false,
  children,
  onClick,
  secondary = false,
  danger = false,
  disabled = false,
  isLoading = false,
}) => {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={clsx(
        `
        flex
        items-center
        justify-center
        gap-2
        rounded-md
        px-3
        py-2
        text-sm
        font-semibold
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-2
      `,
        isDisabled && 'opacity-50 cursor-default',
        fullWidth && 'w-full',
        secondary ? 'text-gray-900' : 'text-white',
        danger &&
          'bg-rose-500 hover:bg-rose-600 focus-visible:outline-rose-600',
        !secondary &&
          !danger &&
          'bg-cyan-500 hover:bg-cyan-600 focus-visible:outline-cyan-600'
      )}
    >
      {isLoading && <ClipLoader size={18} color="currentColor" />}
      {children}
    </button>
  );
};
export default Button;
