import './Input.css';

const Input = ({ 
  disabled = false,
  type = 'text',
  placeholder,
  value,
  onChange,
  ...props 
}) => {
  return (
    <input 
      className={`input ${disabled ? 'input--disabled' : ''}`}
      type={type}
      disabled={disabled}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      {...props}
    />
  );
};

export default Input;