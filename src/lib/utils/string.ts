export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function truncate(input: string, length: number): string {
  if (length <= 0) {
    return "";
  }
  if (input.length <= length) {
    return input;
  }
  if (length <= 3) {
    return input.slice(0, length);
  }
  return `${input.slice(0, length - 3)}...`;
}

export function capitalize(input: string): string {
  if (!input) {
    return "";
  }
  return input.charAt(0).toUpperCase() + input.slice(1);
}
