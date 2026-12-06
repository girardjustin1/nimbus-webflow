import { addons } from "storybook/manager-api";
import { nimbusManagerTheme } from "./nimbus-chrome";

// The Nimbus wordmark replaces the Storybook logo; the small label beside it
// (set in manager-head.html) says which Nimbus Storybook this is.
const PRODUCT_TITLE = "Nimbus Blog Design";

addons.setConfig({
    theme: nimbusManagerTheme(PRODUCT_TITLE),
    sidebar: {
        // First-time visitors see the story of the work first; the reference
        // sections start closed and open on demand.
        collapsedRoots: ["foundations", "components"],
    },
});

// Storybook titles the tab "<page> ⋅ Storybook"; put the product name where "Storybook" is.
const applyTitle = () => {
    if (document.title.includes(PRODUCT_TITLE)) return;
    const page = document.title.replace(/\s*⋅?\s*Storybook\s*$/, "");
    document.title = page ? `${page} ⋅ ${PRODUCT_TITLE}` : PRODUCT_TITLE;
};
applyTitle();
new MutationObserver(applyTitle).observe(document.querySelector("title")!, { childList: true });
