import { useId } from "react";

function Select({
    options = [],
    className = "",
    label,
    ref,
    ...props
}) {
    const id = useId();

    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={id}
                    className="inline-block mb-2 text-sm font-medium text-gray-700"
                >
                    {label}
                </label>
            )}

            <select
                id={id}
                name={label}
                ref={ref}
                className={`
          w-full
          px-3 py-2
          border border-gray-300
          rounded-lg
          bg-white
          text-gray-700
          outline-none
          focus:ring-2
          focus:ring-blue-500
          focus:border-blue-500
          transition
          duration-200
          ${className}
        `}
                {...props}
            >
                {options?.map((item) => (
                    <option value={item} key={item}>
                        {item}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default Select;