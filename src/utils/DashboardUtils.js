export function calculateDailyAverages(reports, numberOfDays) {
    if (!reports || !Number.isInteger(numberOfDays)
        || numberOfDays <= 0) {
        return null;
    }

    const { feedingReport, sleepReport, diaperReport } = reports;

    return {
        feeding: {
            averageOunces:
                feedingReport.totalOunces / numberOfDays,
            averageFeedings:
                feedingReport.totalFeedings / numberOfDays,
            hasActivity: feedingReport.totalFeedings > 0
        },
        sleep: {
            averageSleepMinutes:
                sleepReport.totalSleepMinutes / numberOfDays,
            hasActivity: sleepReport.totalSleepSessions > 0
        },
        diaper: {
            averageDiaperChanges:
                diaperReport.totalDiaperChanges / numberOfDays,
            averageWetDiapers:
                diaperReport.totalWetDiapers / numberOfDays,
            averageSolidDiapers:
                diaperReport.totalSolidDiapers / numberOfDays,
            averageMixedDiapers:
                diaperReport.totalMixedDiapers / numberOfDays,
            hasActivity: diaperReport.totalDiaperChanges > 0
        }
    };
}