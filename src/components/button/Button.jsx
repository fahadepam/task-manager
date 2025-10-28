import './Button.css';

const Button = ({ 
  children, 
  disabled = false, 
  onClick,
  className,
  ...props 
}) => {
  return (
    <button 
      className={`button ${className} ${disabled ? 'button--disabled' : ''} `}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;