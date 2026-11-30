// Keep a separate record per lesson and per local calendar date so two open tabs can both earn credit.
const prefix = "spp-progress:";
const session = new Set();
function has(key) {
  if (session.has(key)) return true;
  try {
    return localStorage.getItem(prefix + key) === "1";
  } catch {
    return false;
  }
}
function mark(key) {
  session.add(key);
  try {
    localStorage.setItem(prefix + key, "1");
  } catch {
    /* Progress remains available in this session. */
  }
}
function calendarDay(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join("-");
}
export const reward = 25;
export const practiceReward = 10;
export function completePractice(unit) {
  const key = "unit:" + unit;
  const first = !has(key);
  mark(key);
  mark("practice:" + calendarDay(new Date()));
  return first;
}
export function solved(day) {
  return has("lesson:" + day);
}
export function complete(day) {
  const first = !solved(day);
  mark("lesson:" + day);
  mark("practice:" + calendarDay(new Date()));
  return first;
}
export function progress() {
  let count = 0,
    next = null;
  for (let day = 1; day <= 100; day++) {
    if (solved(day)) count++;
    else if (next === null) next = day;
  }
  const date = new Date();
  if (!has("practice:" + calendarDay(date))) date.setDate(date.getDate() - 1);
  let streak = 0;
  while (has("practice:" + calendarDay(date))) {
    streak++;
    date.setDate(date.getDate() - 1);
  }
  let practiceUnits = 0;
  for (let n = 1; n <= 10; n++) if (has("unit:" + n)) practiceUnits++;
  return {
    count,
    next,
    streak,
    xp: reward * count + practiceReward * practiceUnits,
  };
}
