import type { Meta, StoryObj } from "@storybook/react-vite";
import { PullQuote } from "./pull-quote";

const meta = {
    title: "Components/Template Parts/Body/Pull Quote",
    component: PullQuote,
    parameters: { layout: "padded" },
    tags: ["autodocs"],
    args: {
        quote: "Every bid competes on the same terms. That’s the whole design.",
        attribution: "Kristen Smith",
        avatarSrc: "news/people/kristen-smith.jpg",
        role: "Chief Product Officer, Nimbus",
        variant: "teal",
        layout: "border",
    },
    argTypes: {
        variant: { control: "inline-radio", options: ["teal", "pink", "navy"] },
        layout: { control: "inline-radio", options: ["border", "centered", "card"] },
    },
} satisfies Meta<typeof PullQuote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The three accent colorways (left-border layout). */
export const Colorways: Story = {
    render: (args) => (
        <div className="flex flex-col gap-6">
            <PullQuote {...args} variant="teal" />
            <PullQuote {...args} variant="pink" />
            <PullQuote {...args} variant="navy" />
        </div>
    ),
};

/** The three layouts. */
export const Layouts: Story = {
    render: (args) => (
        <div className="flex flex-col gap-8">
            <PullQuote {...args} layout="border" />
            <PullQuote {...args} layout="centered" />
            <PullQuote {...args} layout="card" />
        </div>
    ),
};

export const Centered: Story = { args: { layout: "centered" } };
export const Card: Story = { args: { layout: "card", variant: "pink" } };

/** A wall of publisher testimonials — varied people, colorways, and layouts. */
export const Testimonials: Story = {
    render: () => (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <PullQuote
                layout="card"
                variant="teal"
                quote="Switching to Nimbus lifted our eCPMs 31% in the first quarter — without adding a single SDK."
                attribution="Priya Nair"
                avatarSrc="sample-people/priya-nair.jpg"
                role="Head of Monetization, news app"
            />
            <PullQuote
                layout="card"
                variant="pink"
                quote="The Dynamic Unit let us keep our native feel without leaving demand on the table."
                attribution="Marcus Bell"
                avatarSrc="sample-people/marcus-bell.jpg"
                role="VP Product, games studio"
            />
            <PullQuote
                layout="card"
                variant="navy"
                quote="Nimbus' ad quality tooling protected our app rating through our biggest growth year."
                attribution="Elena Vasquez"
                avatarSrc="sample-people/elena-vasquez.jpg"
                role="Head of Growth, social app"
            />
            <PullQuote
                layout="card"
                variant="teal"
                quote="Floors finally feel like a lever we control — pricing power we didn't have before."
                attribution="Chris Tanaka"
                avatarSrc="sample-people/chris-tanaka.jpg"
                role="Yield Lead, streaming app"
            />
        </div>
    ),
};
