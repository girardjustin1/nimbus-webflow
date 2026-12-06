import type { Meta, StoryObj } from "@storybook/react-vite";
import { type NewsImage, type NewsImageGroup, newsImages } from "@/content/blog/news-images";
import { samplePeople } from "@/content/blog/sample-people";

/**
 * The imagery published on nimbus.co/news: the card thumbnails, the article
 * heroes (the same art with a label and, for case studies, metric cards) and the
 * figures used inside articles. Files live in /public/news. The last group is
 * separate: fictional sample people with generated portraits, in
 * /public/sample-people.
 */
const meta = {
    title: "Foundations/Imagery",
    parameters: { layout: "fullscreen" },
    tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj;

const groups: { name: NewsImageGroup; note: string; columns: string }[] = [
    { name: "Thumbnails", note: "One per article, for cards and the directory.", columns: "sm:grid-cols-2 lg:grid-cols-3" },
    { name: "Article heroes", note: "The thumbnail art with its label, shown at the top of an article.", columns: "sm:grid-cols-2 lg:grid-cols-3" },
    { name: "Inline figures", note: "Diagrams and screenshots used inside articles.", columns: "sm:grid-cols-2 lg:grid-cols-4" },
    { name: "Quoted people", note: "Headshots the live site shows next to quotes. Use them only for that person’s own words.", columns: "grid-cols-3! sm:grid-cols-4! lg:grid-cols-6!" },
];

const Tile = ({ image, contain }: { image: NewsImage; contain?: boolean }) => (
    <figure className="m-0 flex flex-col gap-2">
        <img
            src={image.file}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            className={contain ? "aspect-[1.5] w-full rounded-2xl bg-white object-contain p-4 ring-1 ring-secondary ring-inset" : "h-auto w-full rounded-2xl"}
        />
        <figcaption className="flex items-baseline justify-between gap-3 text-xs">
            <span className="font-semibold text-secondary">{image.label}</span>
            <span className="truncate text-quaternary">{image.file}</span>
        </figcaption>
    </figure>
);

export const AllImagery: Story = {
    name: "All imagery",
    render: () => (
        <div className="flex flex-col gap-16 bg-[#f9f7f3] p-8 md:p-12">
            {groups.map((group) => {
                const images = newsImages.filter((image) => image.group === group.name);
                return (
                    <section key={group.name}>
                        <div className="mb-6 flex flex-wrap items-baseline gap-3">
                            <h2 className="text-display-xs font-extrabold text-[#181d27]">{group.name}</h2>
                            <span className="rounded-full bg-[#cef4f4] px-2.5 py-0.5 text-xs font-semibold text-[#0a9a9b]">{images.length}</span>
                            <span className="text-sm text-tertiary">{group.note}</span>
                        </div>
                        <div className={`grid grid-cols-1 gap-6 ${group.columns}`}>
                            {images.map((image) => (
                                <Tile key={image.file} image={image} contain={group.name === "Inline figures"} />
                            ))}
                        </div>
                    </section>
                );
            })}
            <section>
                <div className="mb-6 flex flex-wrap items-baseline gap-3">
                    <h2 className="text-display-xs font-extrabold text-[#181d27]">Sample people</h2>
                    <span className="rounded-full bg-[#cef4f4] px-2.5 py-0.5 text-xs font-semibold text-[#0a9a9b]">{samplePeople.length}</span>
                    <span className="text-sm text-tertiary">
                        Fictional people for sample quotes. The portraits are generated. Never give them a real company or a Nimbus title.
                    </span>
                </div>
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
                    {samplePeople.map((person) => (
                        <figure key={person.file} className="m-0 flex flex-col gap-2">
                            <img src={person.file} alt={`${person.name}, a fictional sample person`} width={256} height={256} loading="lazy" className="h-auto w-full rounded-2xl" />
                            <figcaption className="flex flex-col text-xs">
                                <span className="font-semibold text-secondary">{person.name}</span>
                                <span className="text-quaternary">{person.role}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </section>
        </div>
    ),
};
