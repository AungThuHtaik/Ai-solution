// CustomButton.jsx
import { Link } from 'react-router-dom';

const CustomButton = ({ to, onClick, children, className = '', type = 'button', ...rest }) => {
  // Base styles for the button
  const baseStyles = `relative inline-block px-6 py-3 rounded-lg text-lg font-semibold bg-[#00f2e4] text-[#141626] overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg hover:shadow-[#00f2e4]/30 hover:-translate-y-0.5 group ${className}`;

  // If 'to' prop is provided, render as a Link (for navigation)
  if (to) {
    return (
      <Link to={to} className={baseStyles} {...rest}>
        <span className="relative z-10">{children}</span>
        <span className="absolute inset-0 bg-[#2e9bc0]/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out z-0"></span>
      </Link>
    );
  }

  // Otherwise, render as a button (for onClick handlers)
  return (
    <button
      type={type}
      onClick={onClick}
      className={baseStyles}
      {...rest}
    >
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-0 bg-[#2e9bc0]/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out z-0"></span>
    </button>
  );
};

export default CustomButton;