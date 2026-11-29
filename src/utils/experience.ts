const OFFICIAL_JOINING_DATE = {
  year: 2017,
  month: 6, // June (1-indexed)
  day: 18
} as const;

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const DAYS_PER_YEAR = 365.2425;

/**
 * Calculates professional experience in decimal years (1 decimal place)
 * from the official first job joining date (18 June 2017) to the current date.
 * Uses UTC calendar date arithmetic to avoid timezone and DST discrepancies,
 * and clamps values before the joining date to "0.0".
 */
export function calculateExperienceYears(currentDate: Date = new Date()): string {
  const joiningUtc = Date.UTC(
    OFFICIAL_JOINING_DATE.year,
    OFFICIAL_JOINING_DATE.month - 1,
    OFFICIAL_JOINING_DATE.day
  );

  const todayUtc = Date.UTC(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    currentDate.getDate()
  );

  const elapsedMs = todayUtc - joiningUtc;
  if (elapsedMs <= 0) {
    return '0.0';
  }

  const elapsedDays = elapsedMs / MS_PER_DAY;
  const years = elapsedDays / DAYS_PER_YEAR;
  return Math.max(0, years).toFixed(1);
}
