export function getAgeDisplay(baby) {
    if (!baby) return '';
    const { ageMonths, ageWeeks, ageYears, birthDate } = baby;

    let calculatedDays = null;

    if (birthDate) {
        const birth = new Date(`${birthDate}T00:00:00Z`);
        const today = new Date();

        const todayDate = Date.UTC(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );

        const differenceInTime = todayDate - birth.getTime();

        if (Number.isFinite(differenceInTime)) {
            calculatedDays = Math.floor(
                differenceInTime / (1000 * 60 * 60 * 24)
            );
        }
    }

    if (ageMonths === 0 && ageWeeks === 0 && ageYears === 0) {
        if (calculatedDays === null || calculatedDays < 0) {
            return "Age unavailable";
        }

        if (calculatedDays === 0) {
            return "Newborn";
        }

        return `${calculatedDays} Day${calculatedDays > 1 ? 's' : ''}`;
    }

    if (ageYears >= 1 || ageMonths > 12) {
        const actualYears = ageYears || Math.floor(ageMonths / 12);
        const remainingMonths = ageMonths % 12;
        const yearText = `${actualYears} Year${actualYears > 1 ? 's' : ''}`;
        const monthText = remainingMonths > 0 ? `${remainingMonths} Month${remainingMonths > 1 ? 's' : ''}` : '';
        return [yearText, monthText].filter(Boolean).join(', ');
    }

    if (ageMonths > 0) {
        return `${ageMonths} Month${ageMonths > 1 ? 's' : ''}`;
    }

    return `${ageWeeks} Week${ageWeeks > 1 ? 's' : ''}`;
}
