import { ArrowUpRight } from "@untitledui/icons";
import { type BadgeColor } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";

type Article = {
    id: string;
    href: string;
    thumbnailUrl: string;
    title: string;
    summary: string;
    category: {
        href: string;
        name: string;
    };
    publishedAt: string;
    readingTime: string;
    tags: Array<{ name: string; color: BadgeColor<"color">; href: string }>;
    isFeatured?: boolean;
};

const Simple04Vertical = ({ article, imageClassName, className }: { article: Article; imageClassName?: string; className?: string }) => (
    <div className={cx("flex flex-col gap-4", className)}>
        <div className="relative">
            <a href={article.href} className="w-full" tabIndex={-1}>
                <div className={cx("aspect-[1.5] w-full object-cover bg-[#84D7D9]", imageClassName)} />
            </a>
            <div className="absolute inset-x-0 bottom-0 overflow-hidden bg-linear-to-b from-transparent to-black/40">
                <div className="relative flex items-start justify-between bg-alpha-white/30 p-4 backdrop-blur-md before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-alpha-white/30 md:p-5">
                    <p className="text-sm text-white">{article.publishedAt}</p>
                    <a
                        href={article.category.href}
                        className="rounded-xs text-sm font-semibold text-white outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                        {article.category.name}
                    </a>
                </div>
            </div>
        </div>

        <div className="flex flex-col items-start gap-5">
            <div className="flex flex-col gap-1">
                <a
                    href={article.category.href}
                    className="flex justify-between gap-x-4 rounded-md text-lg font-semibold text-primary outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                    {article.title}
                </a>
                <p className="line-clamp-2 text-md text-tertiary">{article.summary}</p>
            </div>

            <Button href={article.href} color="link-color" size="lg" iconTrailing={ArrowUpRight}>
                Read post
            </Button>
        </div>
    </div>
);

export const BlogSectionSimpleLeftAligned02 = () => {
    const articles: Article[] = [
        {
            id: "article-1",
            title: "Your Reviews Are Part of Your Revenue: How Nimbus Approaches Ad Quality",
            summary: "A one-star review can cost more than the ad earned. How Nimbus approaches ad quality: creative validation, surgical blocking, and revenue-aware decisions.",
            href: "#",
            category: { name: "Product", href: "#" },
            thumbnailUrl: "news/thumbnails/reviews.jpg",
            publishedAt: "July 2026",
            readingTime: "5 min read",
            tags: [
                { name: "Quality", color: "brand", href: "#" },
                { name: "Publishers", color: "indigo", href: "#" },
                { name: "Retention", color: "pink", href: "#" },
            ],
            isFeatured: true,
        },
        {
            id: "article-3.5",
            title: "Floors Are a Publisher’s Pricing Power",
            summary: "In-app bidding gave publishers a better auction. It also handed pricing leverage to the buy side in ways that are easy to miss.",
            href: "#",
            category: { name: "Product", href: "#" },
            thumbnailUrl: "news/thumbnails/floors.jpg",
            publishedAt: "June 2026",
            readingTime: "5 min read",
            tags: [
                { name: "Floors", color: "brand", href: "#" },
                { name: "Pricing", color: "slate", href: "#" },
                { name: "Monetization", color: "brand", href: "#" },
            ],
        },
        {
            id: "article-3",
            title: "Introducing Nimbus+",
            summary: "Nimbus+ bundles premium demand into one consolidated setup — one contract, one billing process, and more competition for your inventory.",
            href: "#",
            category: { name: "Announcement", href: "#" },
            thumbnailUrl: "news/thumbnails/nimbus-plus.jpg",
            publishedAt: "January 2024",
            readingTime: "5 min read",
            tags: [
                { name: "Nimbus+", color: "success", href: "#" },
                { name: "Demand", color: "pink", href: "#" },
            ],
        },
        {
            id: "article-2",
            title: "Unified Auctions Explained",
            summary: "What a unified auction is, how simultaneous bidding raises competition for every impression, and why on Nimbus the highest bid wins, no matter the source.",
            href: "#",
            category: { name: "Product", href: "#" },
            thumbnailUrl: "news/thumbnails/unified-auction.jpg",

            publishedAt: "October 2019",
            readingTime: "4 min read",
            tags: [
                { name: "Programmatic", color: "sky", href: "#" },
                { name: "Unified Auction", color: "pink", href: "#" },
            ],
        },
    ];

    return (
        <section className="bg-[#f9f7f3] py-16 md:py-24">
            <div className="mx-auto max-w-container px-4 md:px-8">
                <div className="max-w-3xl">
                    <h2 className="text-display-sm font-extrabold text-primary md:text-display-md">From the blog</h2>
                    <p className="mt-4 text-lg text-tertiary md:mt-5 md:text-xl">Monetization strategy, product deep-dives, and ad-tech insights.</p>
                </div>

                <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:mt-16 md:grid-cols-2">
                    {articles.slice(0, 4).map((article) => (
                        <li key={article.id}>
                            <Simple04Vertical article={article} />
                        </li>
                    ))}
                </ul>

                <div className="mt-12 flex flex-col gap-3 border-secondary md:mt-16 md:flex-row md:justify-end md:border-t md:pt-4">
                    <Button size="xl">View all posts</Button>
                </div>
            </div>
        </section>
    );
};
