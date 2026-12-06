import { useState } from "react";
import { ArrowUpRight } from "@untitledui/icons";
import { PaginationPageMinimalCenter } from "@/components/application/pagination/pagination";
import { TabList, Tabs } from "@/components/application/tabs/tabs";
import { type BadgeColor } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { Form } from "@/components/base/form/form";
import { Input } from "@/components/base/input/input";
import { NativeSelect } from "@/components/base/select/select-native";
import { NimbusHeader } from "@/components/marketing/nimbus-header";
import { NimbusFooter } from "@/components/marketing/nimbus-footer";
import { SectionDivider } from "@/components/shared-assets/section-divider";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { cx } from "@/utils/cx";

const categories = [
    { id: "all", name: "View all", href: "#" },
    { id: "design", name: "Design", href: "#" },
    { id: "product", name: "Product", href: "#" },
    { id: "software-engineering", name: "Programmatic", href: "#" },
    { id: "customer-success", name: "Publisher Success", href: "#" },
];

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
        id: "article-8",
        title: "How Audiomack Redesigned Mobile Monetization with Nimbus’ Dynamic Unit",
        summary: "Audiomack unlocked ~10% incremental revenue on placements standard formats couldn’t serve with the Nimbus Dynamic Unit.",
        href: "#",
        category: { name: "Case Studies", href: "#" },
        thumbnailUrl: "news/thumbnails/audiomack.jpg",
        publishedAt: "August 2026",
        readingTime: "8 min read",
        tags: [
            { name: "Demand", color: "brand", href: "#" },
            { name: "Dynamic Unit", color: "slate", href: "#" },
            { name: "Mobile", color: "brand", href: "#" },
        ],
    },
    {
        id: "article-6",
        title: "The Nimbus Dynamic Unit: A Native Ad Experience Without Sacrificing Demand",
        summary: "Infinitely customizable to your app’s look and UX, the Dynamic Unit accepts programmatic demand in multiple formats — a native feel without trading away fill.",
        href: "#",
        category: { name: "Product", href: "#" },
        thumbnailUrl: "news/thumbnails/dynamic-unit.jpg",
        publishedAt: "July 2026",
        readingTime: "6 min read",
        tags: [
            { name: "Native", color: "brand", href: "#" },
            { name: "Demand", color: "indigo", href: "#" },
            { name: "Dynamic Unit", color: "brand", href: "#" },
        ],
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
        id: "article-7",
        title: "Nimbus Case Study: Weatherbug",
        summary: "Weatherbug attributes a 17% eCPM lift to adding Nimbus — on top of two existing headers, with less latency and less SDK overhead for a three-person team.",
        href: "#",
        category: { name: "Case Studies", href: "#" },
        thumbnailUrl: "news/thumbnails/weatherbug.jpg",
        publishedAt: "October 2022",
        readingTime: "5 min read",
        tags: [
            { name: "Case Studies", color: "success", href: "#" },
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
    {
        id: "article-4",
        title: "Impression Discrepancy Guidelines",
        summary: "What an impression discrepancy is, how to calculate one, and why gaps above the 10% industry standard deserve a closer look.",
        href: "#",
        category: { name: "Product", href: "#" },
        thumbnailUrl: "news/thumbnails/discrepancy.jpg",
        publishedAt: "September 2019",
        readingTime: "3 min read",
        tags: [
            { name: "Guides & Best Practices", color: "sky", href: "#" },
            { name: "Demand", color: "indigo", href: "#" },
            { name: "Reporting & Transparency", color: "orange", href: "#" },
        ],
    },
    {
        id: "article-5",
        title: "Render Rate Explained",
        summary: "What render rate measures, why a won auction that never renders is money left on the table, and how to keep more of your impressions billable.",
        href: "#",
        category: { name: "Product", href: "#" },
        thumbnailUrl: "news/thumbnails/render-rate.jpg",
        publishedAt: "September 2019",
        readingTime: "6 min read",
        tags: [
            { name: "Benchmarks & Data", color: "brand", href: "#" },
            { name: "Ad Experience", color: "indigo", href: "#" },
            { name: "Guides & Best Practices", color: "brand", href: "#" },
        ],
    },
];


const Simple04Vertical = ({ article, imageClassName, className }: { article: Article; imageClassName?: string; className?: string }) => (
    <div className={cx("flex flex-col gap-4", className)}>
        <div className="relative">
            <a href={article.href} className="w-full" tabIndex={-1}>
                <img src={article.thumbnailUrl} alt={article.title} className={cx("aspect-[1.5] w-full object-cover", imageClassName)} />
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

const tabs = [
    { id: "all", label: "View all", href: "#" },
    { id: "design", label: "Design", href: "#" },
    { id: "product", label: "Product", href: "#" },
    { id: "software-engineering", label: "Programmatic", href: "#" },
    { id: "customer-success", label: "Publisher Success", href: "#" },
];

const BlogHeaderSimple05 = () => {
    const isDesktop = useBreakpoint("lg");
    const [selectedTabIndex, setSelectedTabIndex] = useState(1);

    return (
        <div className="bg-[#f9f7f3]">
            <section className="bg-secondary py-16 md:py-24">
                <div className="mx-auto max-w-container px-4 md:px-8">
                    <div className="mb-3 text-sm font-semibold text-brand-secondary md:text-md">Blog</div>
                    <div className="grid grid-cols-[minmax(1fr,768px)] gap-x-16 lg:grid-cols-[2fr_1fr]">
                        <h2 className="text-display-md font-extrabold text-primary md:text-display-lg">Resource library</h2>

                        <p className="mt-4 text-lg text-tertiary md:mt-6 md:text-xl lg:mt-3 lg:h-0 lg:w-120">
                            Subscribe to learn about new product features, the latest in technology, solutions, and updates.
                        </p>
                        <Form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const data = Object.fromEntries(new FormData(e.currentTarget));
                                console.log("Form data:", data);
                            }}
                            className="mt-8 grid grid-cols-1 items-start gap-4 self-stretch sm:grid-cols-[335px_max-content]"
                        >
                            <div className="flex flex-col gap-1.5">
                                <Input isRequired size="lg" name="email" type="email" placeholder="Enter your email" wrapperClassName="py-0.5" />
                                <span className="self-start text-sm text-tertiary">
                                    We care about your data in our{" "}
                                    <a
                                        href="#"
                                        className="rounded-xs underline underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                                    >
                                        privacy policy
                                    </a>
                                    .
                                </span>
                            </div>
                            <Button size="xl" type="submit">
                                <span className="hidden md:inline">Get started</span>
                                <span className="inline md:hidden">Subscribe</span>
                            </Button>
                        </Form>
                    </div>
                </div>
            </section>

            <main className="mx-auto flex w-full max-w-container flex-col gap-12 px-4 py-16 md:px-8 md:py-24">
                <NativeSelect
                    aria-label="Page tabs"
                    className="md:hidden"
                    value={categories[selectedTabIndex - 1].name}
                    onChange={(event) => setSelectedTabIndex(categories.findIndex((tab) => tab.name === event.target.value))}
                    options={categories.map((tab) => ({ label: tab.name, value: tab.name }))}
                />
                <div className="-m-1 hidden flex-1 self-start overflow-auto p-1 md:flex md:self-auto">
                    <Tabs>
                        <TabList type="button-gray" size="md" items={tabs} />
                    </Tabs>
                </div>

                <ul className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-12">
                    {articles.slice(0, 8).map((article) => (
                        <li key={article.id} className={cx(!isDesktop && "nth-[n+7]:hidden")}>
                            <Simple04Vertical article={article} />
                        </li>
                    ))}
                </ul>

                <PaginationPageMinimalCenter />
            </main>
        </div>
    );
};


const BlogSectionSimpleLeftAligned02 = () => {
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


const BlogPage08 = () => {
    return (
        <div className="bg-[#f9f7f3]">
            <NimbusHeader />

            <BlogHeaderSimple05 />

            <SectionDivider />

            <BlogSectionSimpleLeftAligned02 />

            <SectionDivider />


            <NimbusFooter />
        </div>
    );
};

export default BlogPage08;
