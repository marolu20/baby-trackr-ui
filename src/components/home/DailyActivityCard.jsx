const ACTIVITY_STYLES = {
    FEEDING: {
        accent: "text-[#466B85]",
        background: "bg-[#E5EDF2]",
        border: "border-[#CEDDE6]"
    },
    SLEEP: {
        accent: "text-[#75658C]",
        background: "bg-[#EBE5F0]",
        border: "border-[#DCD3E5]"
    },
    DIAPER: {
        accent: "text-[#527D70]",
        background: "bg-[#E4EFEB]",
        border: "border-[#CCDCD5]"
    }
};

export default function DailyActivityCard({
      activityType,
      title,
      icon: Icon,
      primaryValue,
      primaryUnit,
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
        <div className={`flex h-full min-w-0 flex-col
            gap-3 rounded-xl border p-4
            ${styles.background}
            ${styles.border}
            ${className}`}>
            {/* Card heading */}
            <div className="flex w-full items-center justify-between gap-2">

                <h3 className="text-base font-semibold text-gray-900">
                    {title}
                </h3>

                <Icon
                    className={`h-8 w-8 shrink-0 ${styles.accent}`}
                />

            </div>

            {/* Today's totals */}
            <div>
                <div className="flex flex-wrap items-baseline gap-x-1">
                    <span className={`min-w-0 break-words text-2xl
                        font-semibold ${styles.accent}`}>
                        {primaryValue}
                    </span>

                    {primaryUnit && (
                        <span className="text-sm text-gray-600">
                            {primaryUnit}
                    </span>
                )}
            </div>

                <p className="text-xs text-gray-600">
                    {secondaryValue}
                </p>
            </div>

            {/* Last recorded activity */}
            <div className={`mt-auto border-t pt-3 ${styles.border}`}>

                <div className="flex flex-wrap items-baseline
                    justify-between gap-x-2 gap-y-1">

                    <p className="text-xs font-medium text-gray-600">
                        {lastActivityLabel}
                    </p>

                    {hasLastActivity && (
                        <p className="text-sm font-semibold text-gray-900">
                            {lastActivityValue}
                        </p>
                    )}

                </div>

                {hasLastActivity ? (
                    <p className="mt-1 text-xs text-gray-600">
                        {lastActivityTime}
                    </p>
                ) : (
                    <p className="mt-1 text-sm text-gray-600">
                        {emptyMessage}
                    </p>
                )}

            </div>

        </div>
    );
}