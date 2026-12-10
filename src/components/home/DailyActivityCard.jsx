const ACTIVITY_STYLES = {
    FEEDING: {
        background: "bg-blue-50",
        border: "border-blue-200",
        accent: "text-blue-600",
        divider: "border-blue-200"
    },
    SLEEP: {
        background: "bg-indigo-50",
        border: "border-indigo-200",
        accent: "text-indigo-600",
        divider: "border-indigo-200"
    },
    DIAPER: {
        background: "bg-emerald-50",
        border: "border-emerald-200",
        accent: "text-emerald-600",
        divider: "border-emerald-200"
    }
};

export default function DailyActivityCard({
      activityType,
      title,
      icon: Icon,
      primaryValue,
      secondaryValue,
      lastActivityLabel,
      lastActivityValue,
      lastActivityTime,
      emptyMessage,
      className = ""
  }) {

    const styles = ACTIVITY_STYLES[activityType];

    const hasLastActivity = lastActivityValue != null;

    return (
        <div className={`flex h-full min-w-0 flex-col gap-3 sm:gap-4 rounded-xl border p-4 sm:p-5 ${styles.background} ${styles.border} ${className}`}>
            {/* Card heading */}
            <div className="flex items-center gap-2">

                <Icon className={`h-6 w-6 shrink-0 ${styles.accent}`} />

                <h3 className={`font-semibold ${styles.accent}`}>
                    {title}
                </h3>

            </div>

            {/* Today's totals */}
            <div>
                <p className="break-words text-2xl font-bold text-gray-900">
                    {primaryValue}
                </p>

                <p className="mt-1 text-sm text-gray-600">
                    {secondaryValue}
                </p>
            </div>

            {/* Last recorded activity */}
            <div className={`mt-auto border-t pt-4 ${styles.divider}`}>

                <p className="text-xs font-medium text-gray-500">
                    {lastActivityLabel}
                </p>

                {hasLastActivity ? (
                    <>
                        <p className="mt-1 font-semibold text-gray-900">
                            {lastActivityValue}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            {lastActivityTime}
                        </p>
                    </>
                ) : (
                    <p className="mt-2 text-sm italic text-gray-500">
                        {emptyMessage}
                    </p>
                )}

            </div>

        </div>
    );
}