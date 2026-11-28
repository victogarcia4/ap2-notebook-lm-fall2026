/**
 * Privacy display utilities.
 * Keeps underlying student roster/registry data intact and usable internally
 * while masking student last names and leading Student ID digits in the UI.
 */

/**
 * Formats a student name for public display by removing the last name
 * and keeping only the first name plus the last name initial (e.g. "Dacus, Lynli" -> "Lynli D.").
 * Preserves instructor names as-is when `isInstructor` is true.
 */
export function formatPublicName(fullName: string, isInstructor = false): string {
  if (!fullName) return '';
  const trimmed = fullName.trim();
  if (!trimmed) return '';
  if (isInstructor) return trimmed;

  if (trimmed.includes(',')) {
    const [lastPart, ...rest] = trimmed.split(',');
    const firstPart = rest.join(' ').trim();
    const lastInitial = lastPart.trim().charAt(0).toUpperCase();
    if (firstPart && lastInitial) {
      return `${firstPart} ${lastInitial}.`;
    }
    return firstPart || (lastInitial ? `${lastInitial}.` : trimmed);
  }

  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    const firstPart = parts[0];
    const lastPart = parts[parts.length - 1];
    const lastInitial = lastPart.replace(/\.$/, '').charAt(0).toUpperCase();
    return `${firstPart} ${lastInitial}.`;
  }

  return trimmed;
}

/**
 * Masks a numeric Student ID so only the last four digits remain visible (e.g. "8149636" -> "XXX9636").
 * Non-numeric identifiers (such as "INSTRUCTOR") are returned unchanged.
 */
export function maskStudentId(id: string): string {
  if (!id) return '';
  const trimmed = id.trim();
  if (!/^\d+$/.test(trimmed)) return trimmed;
  if (trimmed.length <= 4) return trimmed;
  return `${'X'.repeat(trimmed.length - 4)}${trimmed.slice(-4)}`;
}
