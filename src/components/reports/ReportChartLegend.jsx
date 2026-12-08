export default function ReportChartLegend({ categories }) {
    return (
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {Object.entries(categories).map(([key, category]) => (
                <div
                    key={key}
                    className="flex items-center gap-2"
                >
                    <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: category.color }}
                    />

                    <span className="text-sm text-gray-600">
                        {category.label}
                    </span>
                </div>
            ))}
        </div>
    );
}