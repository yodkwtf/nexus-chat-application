import clsx from 'clsx';
import { IconType } from 'react-icons';
import { ClipLoader } from 'react-spinners';

interface AuthSocialButtonProps {
  icon: IconType;
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

const AuthSocialButton: React.FC<AuthSocialButtonProps> = ({
  icon: Icon,
  onClick,
  disabled = false,
  isLoading = false,
}) => {
  const isDisabled = disabled || isLoading;

  return (
    <button
      title="Sign in"
      type="button"
      onClick={onClick}
      disabled={isDisabled}
      className={clsx(
        'inline-flex w-full justify-center rounded-md bg-white px-4 py-2 text-gray-500 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-offset-0',
        isDisabled && 'opacity-50 cursor-default'
      )}
    >
      {isLoading ? <ClipLoader size={18} color="currentColor" /> : <Icon />}
    </button>
  );
};
export default AuthSocialButton;
