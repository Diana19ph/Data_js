// Task 2:
// İki tarix arasındakı gün sayını tap.
function getDaysBetweenDifference(date1, date2) {
  const difference = Math.abs(date1 - date2);
  const ms_day = 24 * 60 * 60 * 1000;
  const day = difference / ms_day;
  return day;
}
const start = new Date("2026-06-24");
const end = new Date("2026-09-24");
console.log(getDaysBetweenDifference(start, end));
