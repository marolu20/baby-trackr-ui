export default function DurationValue({ minutes }) {
    if (minutes == null || !Number.isFinite(Number(minutes))) {
        return "N/A";
    }

    const totalMinutes = Number(minutes);
    const hours = Math.floor(totalMinutes / 60);
    const remainingMinutes = totalMinutes % 60;

    return (
        <span className="inline-flex flex-wrap items-baseline gap-x-2">
            {hours > 0 && (
                <span className="whitespace-nowrap">
                    {hours}{" "}
                    <span className="text-sm font-normal text-gray-500">
                        hr
                    </span>
                </span>
            )}

            {(remainingMinutes > 0 || hours === 0) && (
                <span className="whitespace-nowrap">
                    {remainingMinutes}{" "}
                    <span className="text-sm font-normal text-gray-500">
                        min
                    </span>
                </span>
            )}
        </span>
    );
}