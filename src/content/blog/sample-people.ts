/**
 * Fictional people for sample quotes and contributor lists. The portraits are
 * generated; they are not photographs of real people. Keep them off real
 * companies and Nimbus titles: real people are in news-images.ts and only ever
 * say their own published words.
 */
export interface SamplePerson {
    name: string;
    role: string;
    /** Path under /public, written without a leading slash so it also works on GitHub Pages. */
    file: string;
}

export const samplePeople: SamplePerson[] = [
    { name: "Priya Nair", role: "Head of Monetization, news app", file: "sample-people/priya-nair.jpg" },
    { name: "Marcus Bell", role: "VP Product, games studio", file: "sample-people/marcus-bell.jpg" },
    { name: "Elena Vasquez", role: "Head of Growth, social app", file: "sample-people/elena-vasquez.jpg" },
    { name: "Chris Tanaka", role: "Yield Lead, streaming app", file: "sample-people/chris-tanaka.jpg" },
    { name: "Maya Chen", role: "Head of Monetization, recipe app", file: "sample-people/maya-chen.jpg" },
    { name: "Devon Ellis", role: "VP Product, trivia app", file: "sample-people/devon-ellis.jpg" },
    { name: "Dana Wolfe", role: "Product Manager", file: "sample-people/dana-wolfe.jpg" },
    { name: "Noah Frank", role: "Frontend Engineer", file: "sample-people/noah-frank.jpg" },
];
