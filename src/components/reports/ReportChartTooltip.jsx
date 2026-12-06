export default function ReportChartTooltip({
   date,
   label,
   value,
   color,
   unit
}) {
    return (
        <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-md">
            <p className="mb-2 text-sm font-semibold text-gray-900">
                {date}
            </p>

            <div className="flex items-center gap-2">
                <span
                    className="h-3 w-3 rounded-sm"
                    style={{ backgroundColor: color }}
                />

                <span className="text-sm text-gray-500">
                    {label}
                </span>

                <span className="text-sm font-semibold text-gray-900">
                    {value}{unit ? ` ${unit}` : ""}
                </span>
            </div>
        </div>
    );
}