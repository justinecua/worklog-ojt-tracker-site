export function ringColor(percent) {
  if (percent >= 75) return "stroke-success";
  if (percent >= 40) return "stroke-warning";
  return "stroke-danger";
}
