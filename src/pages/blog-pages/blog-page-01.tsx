import { useState } from "react";
import { ArrowUpRight } from "@untitledui/icons";
import { PaginationPageDefault } from "@/components/application/pagination/pagination";
import { TabList, Tabs } from "@/components/application/tabs/tabs";
import { type BadgeColor } from "@/components/base/badges/badges";
import { Select } from "@/components/base/select/select";
import { NimbusHeader } from "@/components/marketing/nimbus-header";
import { NimbusFooter } from "@/components/marketing/nimbus-footer";
import { SectionDivider } from "@/components/shared-assets/section-divider";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { cx } from "@/utils/cx";

const sortByOptions = [
    { id: "recent", label: "Most recent" },
    { id: "popular", label: "Most popular" },
    { id: "viewed", label: "Most viewed" },
];

const tabs = [
    { id: "all", label: "View all" },
    { id: "design", label: "Design" },
    { id: "product", label: "Product" },
    { id: "software-engineering", label: "Programmatic" },
    { id: "customer-success", label: "Publisher Success" },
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
        id: "article-01",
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
        id: "article-09",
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
        id: "article-07",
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
        id: "article-04",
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
        id: "article-03",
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
        id: "article-08",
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
        id: "article-02",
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
        id: "article-05",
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
        id: "article-06",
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

const Simple01Vertical = ({ article, imageClassName }: { article: Article; imageClassName?: string }) => (
    <div className="flex flex-col gap-4">
        <a href={article.href} className="overflow-hidden rounded-2xl" tabIndex={-1}>
            <img src={article.thumbnailUrl} alt={article.title} className={cx("aspect-[1.5] w-full object-cover transition duration-100 ease-linear hover:scale-105", imageClassName)} />
        </a>

        <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-brand-secondary">{article.category.name}</span>
                <div className="flex flex-col gap-1">
                    <a
                        href={article.href}
                        className="group/title flex justify-between gap-x-4 rounded-md text-lg font-semibold text-primary outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                        {article.title}
                        <ArrowUpRight
                            className="mt-0.5 size-6 shrink-0 text-fg-quaternary transition duration-100 ease-linear group-hover/title:text-fg-quaternary_hover"
                            aria-hidden="true"
                        />
                    </a>

                    <p className="line-clamp-2 text-md text-tertiary">{article.summary}</p>
                </div>
            </div>

            <p className="text-sm text-tertiary">{article.publishedAt}</p>
        </div>
    </div>
);

const BlogHeaderFeaturedPost01 = () => {
    const isDesktop = useBreakpoint("lg");
    const [sortBy, setSortBy] = useState(sortByOptions[0].id);

    const featuredArticle: Article = {
        id: "article-001",
        category: { name: "Product", href: "#" },
        thumbnailUrl: "news/thumbnails/nimbus-3-0.jpg",
        title: "Announcing Nimbus SDK 3.0",
        summary: "Our lightest, fastest, most dependable SDK yet is now available for iOS, Android and Unity.",
        href: "#",
        publishedAt: "November 2026",
        readingTime: "4 min read",
        tags: [
            { name: "Product Updates", color: "gray", href: "#" },
            { name: "Ad Experience", color: "gray", href: "#" },
        ],
    };

    return (
        <div className="bg-[#f9f7f3]">
            <section className="bg-[#f9f7f3] py-16 md:py-24">
                <div className="mx-auto max-w-container px-4 md:px-8">
                    <div className="flex w-full max-w-3xl flex-col">
                        <span className="text-sm font-semibold text-brand-secondary md:text-md">Nimbus blog</span>
                        <h2 className="mt-3 text-display-md font-extrabold text-primary md:text-display-lg">Insights for in-app publishers</h2>
                        <p className="mt-4 text-lg text-tertiary md:mt-6 md:text-xl">Monetization strategy, product deep-dives, and ad-tech insights.</p>
                    </div>
                </div>
            </section>

            <main className="mx-auto flex w-full max-w-container flex-col gap-12 px-4 pb-16 md:gap-16 md:px-8 md:pb-24">
                <a
                    href={featuredArticle.href}
                    className="relative hidden w-full overflow-hidden rounded-2xl outline-focus-ring select-none focus:outline-2 focus:outline-offset-4 md:block md:h-145 lg:h-180"
                >
                    <img src="news/thumbnails/nimbus-3-0.jpg" alt={featuredArticle.title} className="absolute inset-0 size-full rounded-[inherit] object-cover outline-[0.5px] -outline-offset-[0.5px] outline-alpha-black/10" />

                    <div className="absolute inset-x-0 bottom-0 w-full bg-linear-to-t from-[#003a5b] via-[#003a5b]/80 to-transparent pt-32">
                        <div className="flex w-full flex-col gap-6 p-8">
                            <div className="flex flex-col gap-2">
                                <div className="flex gap-4">
                                    <p className="flex-1 text-display-xs font-extrabold text-white">{featuredArticle.title}</p>
                                    <ArrowUpRight className="size-6 shrink-0 text-fg-white" />
                                </div>
                                <p className="line-clamp-2 text-md text-white/80">{featuredArticle.summary}</p>
                            </div>
                            <div className="flex gap-6">
                                <div className="flex flex-1 gap-8">
                                    <div className="flex flex-col gap-2">
                                        <p className="text-sm font-semibold text-white">Published on</p>
                                        <div className="flex h-10 items-center">
                                            <p className="text-md font-semibold text-white">{featuredArticle.publishedAt}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <p className="text-sm font-semibold text-white">File under</p>
                                    <ul className="flex h-10 items-center gap-2">
                                        {featuredArticle.tags.map((tag) => (
                                            <li
                                                key={tag.name}
                                                className="rounded-full bg-transparent px-2 py-0.5 text-xs font-medium text-fg-white ring-1 ring-white/30 ring-inset"
                                            >
                                                {tag.name}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </a>

                <div className="md:hidden">
                    <Simple01Vertical article={featuredArticle} />
                </div>

                <div className="flex flex-col items-end gap-8 md:flex-row">
                    <Tabs className="w-full">
                        <TabList type="underline" size="md" items={tabs} className="overflow-auto" />
                    </Tabs>

                    <div className="relative w-full md:max-w-44">
                        <Select aria-label="Sort by" size="md" value={sortBy} onChange={(value) => setSortBy(value as string)} items={sortByOptions}>
                            {(item) => <Select.Item id={item.id}>{item.label}</Select.Item>}
                        </Select>
                    </div>
                </div>

                <ul className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-12 lg:grid-cols-3">
                    {articles.map((article, index) => (
                        <li key={index} className={cx(!isDesktop && "nth-[n+7]:hidden")}>
                            <Simple01Vertical article={article} />
                        </li>
                    ))}
                </ul>

                <PaginationPageDefault rounded />
            </main>
        </div>
    );
};





const BlogPage01 = () => {
    return (
        <div className="bg-[#f9f7f3]">
            <NimbusHeader />

            <BlogHeaderFeaturedPost01 />

            <SectionDivider />



            <NimbusFooter />
        </div>
    );
};

export default BlogPage01;
