import { LuChartColumn } from "react-icons/lu";

export default function EmptyChartState({
    title,
    message,
    iconColor,
    iconBackground
}) {
    return (
        <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
            <div className={`flex h-16 w-16 items-center justify-center rounded-full ${iconBackground}`}>
                <LuChartColumn className={`h-8 w-8 ${iconColor}`} />
            </div>

            <h4 className="font-medium text-gray-700">
                {title}
            </h4>

            <p className="text-sm text-gray-500">
                {message}
            </p>
        </div>
    );
}