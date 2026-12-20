export function isValidText(value) {
  const pattern =
    /^[\p{L}\p{M}]+(?:[\s'’.,-]+[\p{L}\p{M}]+)*\.?$/u;

  return pattern.test(value.trim());
}