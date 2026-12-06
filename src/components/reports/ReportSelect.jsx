import { HiChevronDown } from "react-icons/hi";

export default function ReportSelect({
     id,
     value,
     onChange,
     options,
     ariaLabel,
     width = "w-48"
 }) {
    return (
        <div className="relative">
            <select
                id={id}
                aria-label={ariaLabel}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className={`${width} appearance-none bg-none rounded-lg border border-gray-300 bg-white px-3 py-2.5 pr-10 text-left text-sm text-gray-700`}
            >
                {options.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>

            <HiChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
                aria-hidden="true"
            />
        </div>
    );
}