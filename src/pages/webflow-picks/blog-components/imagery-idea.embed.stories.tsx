import type { Meta, StoryObj } from "@storybook/react-vite";
import { buildImageryEmbed } from "@/webflow-embeds/builders";
import { EmbedPlayground } from "@/webflow-embeds/embed-playground";

interface Args {
    imageUrl: string;
    alt: string;
    showCaption: boolean;
    caption: string;
    ratio: string;
}

const meta: Meta<Args> = {
    title: "Webflow Kit/Embed Kit/Media & Meta/Imagery Idea",
    parameters: { layout: "fullscreen" },
    decorators: [
        (Story) => (
            <div className="bg-primary px-4 py-10 md:px-8">
                <div className="mx-auto max-w-200">
                    <Story />
                </div>
            </div>
        ),
    ],
    argTypes: {
        imageUrl: { name: "Image URL" },
        alt: { name: "Alt text" },
        showCaption: { name: "Show caption/note", control: "boolean" },
        caption: { name: "Caption / note" },
        ratio: { name: "Aspect ratio", control: "inline-radio", options: ["16/9", "3/2", "1/1", "4/5"] },
    },
};

export default meta;
type Story = StoryObj<Args>;

/** Point the image URL at a Webflow asset (e.g. from your blog-src folder). Toggle the caption on/off and edit the note freely. */
export const Embed: Story = {
    args: {
        imageUrl: "news/thumbnails/dynamic-unit.jpg",
        alt: "The Nimbus Dynamic Unit shown in three app layouts",
        showCaption: true,
        caption: "Imagery idea: The Nimbus Dynamic Unit in three app layouts",
        ratio: "16/9",
    },
    render: (args) => (
        <EmbedPlayground html={buildImageryEmbed({ imageUrl: args.imageUrl, alt: args.alt, ratio: args.ratio, showCaption: args.showCaption, caption: args.caption || undefined })} />
    ),
};
