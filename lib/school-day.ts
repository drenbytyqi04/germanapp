/** The date in Kosovo as YYYY-MM-DD. The database counts the daily budget by the same time zone. */
export function schoolDay(daysAgo = 0, now = Date.now()) {
  const moment = new Date(now - daysAgo * 86_400_000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Belgrade" }).format(moment);
}
