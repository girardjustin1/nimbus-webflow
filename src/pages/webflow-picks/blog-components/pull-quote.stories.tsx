import type { Meta, StoryObj } from "@storybook/react-vite";
import { PullQuote } from "@/components/marketing/article-enrichments/article-enrichments";

const meta = {
    title: "Components/Article Components/Callouts & Quotes/Pull Quote",
    component: PullQuote,
    parameters: { layout: "fullscreen" },
    decorators: [
        (Story) => (
            <div className="bg-[#f9f7f3] px-4 py-10 md:px-8">
                <div className="mx-auto max-w-180">
                    <Story />
                </div>
            </div>
        ),
    ],
} satisfies Meta<typeof PullQuote>;

export default meta;

/** Pink — the default brand colorway. */
export const Pink: StoryObj = {
    render: () => (
        <PullQuote
            quote="Every bid competes on the same terms. That’s the whole design."
            attribution="Kristen Smith"
            avatarSrc="news/people/kristen-smith.jpg"
            role="Chief Product Officer, Nimbus"
            variant="pink"
            layout="border"
            avatarRing="pink"
        />
    ),
};

/** Teal — the signature brand colorway. */
export const Teal: StoryObj = {
    render: () => (
        <PullQuote
            quote="We kept our native look and finally stopped leaving demand on the table."
            attribution="Priya Nair"
            avatarSrc="sample-people/priya-nair.jpg"
            role="Head of Monetization, news app"
            variant="teal"
            layout="border"
            avatarRing="teal"
        />
    ),
};

/** Navy — the deep brand colorway. */
export const Navy: StoryObj = {
    render: () => (
        <PullQuote
            quote="Moving to full-stack mediation helped us better align our monetization infrastructure with the scale and complexity of Tumblr’s mobile experience — and the results have been significant."
            attribution="Julia Wilson"
            avatarSrc="news/people/julia-wilson.jpg"
            role="Tumblr"
            variant="navy"
            layout="border"
            avatarRing="navy"
        />
    ),
};
