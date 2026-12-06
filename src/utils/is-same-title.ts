/** True when two article titles are the same apart from straight vs. curly apostrophes and letter case. */
export const isSameTitle = (a?: string, b?: string): boolean => {
    if (!a || !b) return false;
    const normalize = (title: string) => title.replace(/[‘’]/g, "'").trim().toLowerCase();
    return normalize(a) === normalize(b);
};
