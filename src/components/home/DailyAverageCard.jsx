const ACTIVITY_STYLES = {
    FEEDING: {
        accent: "text-blue-600"
    },
    SLEEP: {
        accent: "text-indigo-600"
    },
    DIAPER: {
        accent: "text-emerald-600"
    }
};

export default function DailyAverageCard({
     activityType,
     title,
     icon: Icon,
     primaryValue,
     hasActivity,
     children,
     className = ""
 }) {

    const styles = ACTIVITY_STYLES[activityType];

    return (
        <div className={`flex h-full min-w-0 flex-col
            gap-3 sm:gap-4 rounded-xl border
            border-gray-200 bg-white p-4 sm:p-5
            ${className}`}>

            <div className="flex items-center gap-2">

                <Icon
                    className={`h-6 w-6 shrink-0 ${styles.accent}`}
                />

                <h3 className={`font-semibold ${styles.accent}`}>
                    {title}
                </h3>

            </div>

            {hasActivity ? (
                <>
                    <div>

                        <p className="break-words text-2xl font-bold text-gray-900">
                            {primaryValue}
                        </p>

                        <p className="mt-1 text-sm text-gray-600">
                            per day
                        </p>

                    </div>

                    {children && (
                        <div className="border-t border-gray-200 pt-4">
                            {children}
                        </div>
                    )}
                </>
            ) : (
                <p className="text-sm italic text-gray-500">
                    No activity recorded
                </p>
            )}

        </div>
    );
}