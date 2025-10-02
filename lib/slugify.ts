// Basic slugify for titles
export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function ensureUniqueSlug(desired: string, existing: string[]) {
  if (!existing.includes(desired)) return desired
  let i = 1
  let candidate = `${desired}-${i}`
  while (existing.includes(candidate)) {
    i += 1
    candidate = `${desired}-${i}`
  }
  return candidate
}
