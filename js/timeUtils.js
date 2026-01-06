function formatStartMessage(startDate) {
    const now = new Date();

    // Create date-only copies (no mutation)
    const startDay = new Date(
        startDate.getFullYear(),
        startDate.getMonth(),
        startDate.getDate()
    );

    const today = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    );

    const diffDays = Math.round(
        (startDay - today) / (1000 * 60 * 60 * 24)
    );

    // 🔒 FORCE 24-HOUR FORMAT
    const hh = startDate.getHours().toString().padStart(2, "0");
    const mm = startDate.getMinutes().toString().padStart(2, "0");

    if (diffDays === 0) {
        return `Start by <b>${hh}:${mm}</b> today`;
    } else if (diffDays === 1) {
        return `Start by <b>${hh}:${mm}</b> tomorrow`;
    } else {
        return `Start by <b>${hh}:${mm}</b> on ${startDate.toDateString()}`;
    }
}
