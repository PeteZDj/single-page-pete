import { progress, complete } from "../studio/progress.js";
const prefix = "spp-build:v1:";
const memory = new Map();
export function keyList() {
  const keys = new Set(memory.keys());
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(prefix)) keys.add(k.slice(prefix.length));
    }
  } catch {}
  return [...keys];
}
export function read(key, fallback = null) {
  if (memory.has(key)) return memory.get(key);
  try {
    const value = localStorage.getItem(prefix + key);
    if (value !== null) return JSON.parse(value);
  } catch {}
  return memory.has(key) ? memory.get(key) : fallback;
}
export function save(key, value) {
  memory.set(key, value);
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
    memory.delete(key);
    return true;
  } catch {
    return false;
  }
}
export function today(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
export function credit(key, points) {
  const id = "earned:" + key;
  const fresh = read(id) === null;
  if (fresh) save(id, { points, date: today() });
  return fresh ? points : 0;
}
export function passed(day, id) {
  return read("earned:step:" + day + ":" + id) !== null;
}
export function finished(day) {
  return read("finish:" + day, false);
}
export function finish(day) {
  save("finish:" + day, true);
  complete(day);
}
export function score() {
  const base = progress();
  const all = keyList()
    .filter((k) => k.startsWith("earned:"))
    .map((k) => read(k))
    .filter(Boolean);
  const dates = new Set(all.map((record) => record.date));
  const date = new Date();
  function active() {
    try {
      return (
        dates.has(today(date)) ||
        localStorage.getItem(
          "spp-progress:practice:" +
            [date.getFullYear(), date.getMonth() + 1, date.getDate()].join("-"),
        ) === "1"
      );
    } catch {
      return dates.has(today(date));
    }
  }
  if (!active()) date.setDate(date.getDate() - 1);
  let streak = 0;
  while (active()) {
    streak++;
    date.setDate(date.getDate() - 1);
  }
  return {
    xp: base.xp + all.reduce((sum, r) => sum + r.points, 0),
    streak: Math.max(streak, base.streak),
    steps: all.filter((r) => r.points === 5).length,
  };
}
export function stepCount(day) {
  return keyList().filter((k) => k.startsWith("earned:step:" + day + ":"))
    .length;
}
