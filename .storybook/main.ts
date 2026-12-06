import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
    // Note: the "White Background" category is temporarily hidden. Its files
    // live in src/pages/white-background/ but their story files use a
    // `.stories.hidden.tsx` suffix so Storybook does not discover them.
    // To bring the category back, rename `*.stories.hidden.tsx` →
    // `*.stories.tsx` in that folder (see scripts note in the PR/commit).
  ],
  // Docs only, the same as the Nimbus Design System Storybook. The testing addons
  // from `storybook init` (Vitest, a11y, Chromatic) add a "Run tests" bar, a Share
  // button and per-story panels that a design showcase does not need. To bring one
  // back, add its name here: the packages are still installed.
  "addons": [
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/react-vite",
  // A design showcase, not an onboarding flow: no "what's new" toast and no
  // "become an expert" checklist in the sidebar.
  "core": { "disableWhatsNewNotifications": true },
  "features": { "sidebarOnboardingChecklist": false }
};
export default config;