/**
 * Up to two initials for an avatar fallback: the first letters of the first and last word.
 * Anything after a comma is treated as a role ("Kristen Smith, Chief Product Officer" gives "KS").
 */
export const getInitials = (name: string): string => {
    const words = name.split(",")[0].trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return "";
    const letters = words.length === 1 ? [words[0][0]] : [words[0][0], words[words.length - 1][0]];
    return letters.join("").toUpperCase();
};
