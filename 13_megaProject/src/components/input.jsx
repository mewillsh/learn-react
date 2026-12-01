import { useId } from "react";

export default function Input({
  label,
  className = "",
  type = "text",
  ref,
  ...props
}) {
  const id = useId();

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        ref={ref}
        type={type}
        className={`w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 placeholder:text-slate-400 disabled:cursor-not-allowed disabled:bg-slate-100
          ${className}
        `}
        {...props}
      />
    </div>
  );
}