import React from "react";


function Input({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  autoComplete,
  required = false,
  icon,
  error,
  hint,
  className = "",
}) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
      )}

      <div
        className={`
          flex items-center rounded-lg border px-3 py-2.5 bg-white transition
          ${
            error
              ? "border-red-400 focus-within:ring-2 focus-within:ring-red-400"
              : "border-gray-300 focus-within:ring-2 focus-within:ring-violet-500"
          }
          ${className}
        `}
      >
        {icon && <span className="mr-2 text-gray-400">{icon}</span>}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          className="w-full text-sm outline-none bg-transparent placeholder:text-gray-400"
        />
      </div>

      {(error || hint) && (
        <p className={`mt-1 text-xs ${error ? "text-red-500" : "text-gray-500"}`}>
          {error || hint}
        </p>
      )}
    </div>
  );
}


export default  Input;