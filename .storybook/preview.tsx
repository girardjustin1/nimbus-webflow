import type { Preview } from "@storybook/react-vite";

// Import the Untitled UI design system styles (Tailwind + theme tokens)
// so components render with the correct theme inside Storybook.
import "../src/styles/globals.css";

// Namespaced blog-embed styles, so the Webflow embed previews render exactly
// as they will on the Webflow site (which loads this same CSS once).
import "../src/webflow-embeds/blog-embeds.css";

import { nimbusDocsTheme } from "./nimbus-chrome";

const preview: Preview = {
    parameters: {
        // Docs pages read in Proxima Nova on the app body colours (see nimbus-chrome.ts).
        docs: { theme: nimbusDocsTheme },
        options: {
            storySort: {
                method: "alphabetical",
                // Five sections, top to bottom, for someone meeting this for the first time:
                //   Start Here    the case study: what this is, what was built, where to go next
                //   Blog Pages    the work shown whole: the pages live on Webflow, then the template explorations
                //   Webflow Kit   how it ships: the Rich Text style guide and the copy-paste Embed Kit
                //   Foundations   colour, type, icons, shape, elevation, logos, imagery
                //   Components    the finer details: article components, then the parts the templates are built from
                // Old addresses (before the 6 Dec 2026 regroup) redirect to the new ones (manager-head.html).
                order: [
                    "Start Here",
                    ["Overview", "How to read this", "What’s inside", "*"],
                    "Blog Pages",
                    [
                        "Blog Directory",
                        "Case Studies",
                        "News",
                        "Article Templates",
                        ["Blog Directory", "01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11"],
                    ],
                    "Webflow Kit",
                    ["Content Style Guide", "Image Sizes", "Embed Kit", ["Stylesheet", "Charts runtime", "*"]],
                    "Foundations",
                    ["Color", "Typography", "Icons", "Shape", "Elevation", "Logos", "Imagery"],
                    "Components",
                    ["Article Components", "Template Parts", ["Navigation", "Breadcrumbs", "Body", "Footer"]],
                    "White Background",
                    ["Blog Directory", "Case Studies", "News", "Blog Components"],
                    "*",
                ],
            },
        },
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },

        a11y: {
            // 'todo' - show a11y violations in the test UI only
            // 'error' - fail CI on a11y violations
            // 'off' - skip a11y checks entirely
            test: "todo",
        },
    },
};

export default preview;
