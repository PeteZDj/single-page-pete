import { keyList, read, save, credit } from "../build/state.js";
const prefix = (day) => "submission:" + day + ":";
// The library needs only record keys. Load code snapshots when the learner opens history.
export function challengeProgress() {
  const keys = keyList();
  return {
    attempted: new Set(
      keys
        .filter((key) => key.startsWith("submission:"))
        .map((key) => Number(key.split(":")[1])),
    ),
    solved: new Set(
      keys
        .filter((key) => key.startsWith("earned:challenge:"))
        .map((key) => Number(key.split(":")[2])),
    ),
  };
}
export function historyFor(day) {
  return keyList()
    .filter((k) => k.startsWith(prefix(day)))
    .sort()
    .reverse()
    .map((k) => read(k))
    .filter(Boolean);
}
export function recordSubmission(day, source, rows) {
  const time = new Date().toISOString(),
    accepted = rows.every((row) => row.ok);
  const durable = save(prefix(day) + time + ":" + crypto.randomUUID(), {
    time,
    source,
    rows,
    accepted,
  });
  const xp = accepted ? credit("challenge:" + day, 15) : 0;
  return { durable, xp };
}
