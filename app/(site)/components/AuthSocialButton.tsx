import clsx from 'clsx';
import { IconType } from 'react-icons';
import { ClipLoader } from 'react-spinners';

interface AuthSocialButtonProps {
  icon: IconType;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

const AuthSocialButton: React.FC<AuthSocialButtonProps> = ({
  icon: Icon,
  label,
  onClick,
  disabled = false,
  isLoading = false,
}) => {
  const isDisabled = disabled || isLoading;

  return (
    <button
      title={`Continue with ${label}`}
      type="button"
      onClick={onClick}
      disabled={isDisabled}
      className={clsx(
        'inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-inset ring-slate-300 transition hover:bg-slate-50 hover:ring-slate-400 focus:outline-offset-0',
        isDisabled && 'opacity-50 cursor-default'
      )}
    >
      {isLoading ? (
        <ClipLoader size={18} color="currentColor" />
      ) : (
        <>
          <Icon className="h-4 w-4" />
          {label}
        </>
      )}
    </button>
  );
};
export default AuthSocialButton;
