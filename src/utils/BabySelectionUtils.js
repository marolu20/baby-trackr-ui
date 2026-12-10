const SELECTED_BABY_KEY = "babyTracker.selectedBabyId";

export function getStoredBabyId() {
    try {
        return localStorage.getItem(SELECTED_BABY_KEY);
    } catch (error) {
        console.warn("Unable to retrieve selected baby:", error);
        return null;
    }
}

export function storeSelectedBabyId(babyId) {
    try {
        localStorage.setItem(SELECTED_BABY_KEY, String(babyId));
    } catch (error) {
        console.warn("Unable to store selected baby:", error);
    }
}

export function clearStoredBabyId() {
    try {
        localStorage.removeItem(SELECTED_BABY_KEY);
    } catch (error) {
        console.warn("Unable to clear selected baby:", error);
    }
}