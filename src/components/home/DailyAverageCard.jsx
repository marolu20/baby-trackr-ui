const ACTIVITY_STYLES = {
    FEEDING: {
        accent: "text-[#466B85]"
    },
    SLEEP: {
        accent: "text-[#75658C]"
    },
    DIAPER: {
        accent: "text-[#527D70]"
    }
};

export default function DailyAverageCard({
     activityType,
     title,
     icon: Icon,
     primaryValue,
     primaryUnit,
     hasActivity,
     children,
     className = ""
 }) {

    const styles = ACTIVITY_STYLES[activityType];

    return (
        <div className={`flex h-full min-w-0 flex-col
            gap-3 rounded-xl border
            border-gray-200 bg-white p-4
            ${className}`}>

            <div className="flex w-full items-center justify-between gap-2">

                <h3 className="text-base font-semibold text-gray-900">
                    {title}
                </h3>

                <Icon
                    className={`ml-auto h-8 w-8 shrink-0 ${styles.accent}`}
                />

            </div>

            {hasActivity ? (
                <>
                    <div>

                        <div className="flex flex-wrap items-baseline gap-x-1">

                            <span className={`min-w-0 break-words text-2xl
                                font-semibold ${styles.accent}`}>
                                {primaryValue}
                            </span>

                            {primaryUnit && (
                                <span className="text-sm text-gray-500">
                                    {primaryUnit}
                                </span>
                            )}

                        </div>

                        <p className="text-xs text-gray-500">
                            per day
                        </p>

                    </div>

                    {children && (
                        <div className="border-t border-gray-200 pt-3">
                            {children}
                        </div>
                    )}
                </>
            ) : (
                <p className="text-sm text-gray-500">
                    No activity recorded
                </p>
            )}

        </div>
    );
}