export default function ReportSummaryCard({
  title,
  value,
  unit,
  icon: Icon,
  iconColor,
  iconBackground
}) {
    return (
        <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${iconBackground}`}>
                <Icon className={`h-7 w-7 ${iconColor}`} />
            </div>

            <div>
                <h3 className="mb-1 text-sm font-medium text-gray-500">
                    {title}
                </h3>

                <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-gray-900">
                    {value}
                </span>

                    {unit && (
                        <span className="text-sm text-gray-500">
                        {unit}
                    </span>
                    )}
                </div>
            </div>

        </div>
    );
}