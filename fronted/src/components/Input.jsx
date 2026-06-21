import React, { useId } from "react";

const Input = React.forwardRef(
  (
    {
      type = "text",
      label,
      placeholder,
      className = "",
      error,
      name,
      ...props
    },
    ref
  ) => {
    const id = useId()
    return (
      <div className={`mb-4 ${className}`}>
        {label && (
          <label className="block text-gray-700 text-sm font-medium mb-1">
            {label}
          </label>
        )}
        <input
        id = {id}
          type={type}
          placeholder={placeholder}
          ref={ref}
          name={name}
          {...props}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2`}
          
        />
        <p className="text-red-500 text-sm mt-1">{error}</p>
      </div>
    );
  }
);

Input.displayName = "Input"; // Helps with debugging
export default Input;