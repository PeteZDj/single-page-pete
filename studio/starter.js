// Both practice modes begin with the same editable fault in the finished website.
export function makeStarter(finished, exercise) {
  const pattern = exercise.target.startsWith("REGEX:")
    ? new RegExp(exercise.target.slice(6))
    : exercise.target;
  const at =
    typeof pattern === "string"
      ? finished.indexOf(pattern)
      : finished.search(pattern);
  if (at < 0)
    throw new Error(
      "The exercise starter needs to be updated for this lesson.",
    );
  return {
    code: finished.replace(pattern, () => exercise.starter),
    line: finished.slice(0, at).split("\n").length - 1,
  };
}
