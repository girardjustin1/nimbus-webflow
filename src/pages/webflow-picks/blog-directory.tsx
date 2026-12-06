import { useState } from "react";
import { SearchLg } from "@untitledui/icons";
import { PaginationPageMinimalCenter } from "@/components/application/pagination/pagination";
import { BadgeGroup } from "@/components/base/badges/badge-groups";
import { Input } from "@/components/base/input/input";
import { NativeSelect } from "@/components/base/select/select-native";
import { NimbusHeader } from "@/components/marketing/nimbus-header";
import { NimbusFooter } from "@/components/marketing/nimbus-footer";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { cx } from "@/utils/cx";
import { BlogThumbnailCard, type WebflowArticle } from "./blog-thumbnail-card";
import { toMonthYear } from "./format-date";

/**
 * Webflow Guide — Blog Directory.
 *
 * A fork of Blog Directory / 04 (BlogHeaderSidebar02) for the Webflow port:
 * card bylines (author name + avatar) are removed, cards are stamped by
 * month/year only, and the category filters + card labels use the Webflow
 * Picks taxonomy — Case Study, News, Announcement, Product.
 */
const categories = [
    { id: "all", name: "View all", href: "#" },
    { id: "case-study", name: "Case Studies", href: "#" },
    { id: "news", name: "News", href: "#" },
    { id: "announcement", name: "Announcement", href: "#" },
    { id: "product", name: "Product", href: "#" },
];

const articles: WebflowArticle[] = [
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

const tabs = [
    { id: "all", label: "View all", href: "#" },
    { id: "case-study", label: "Case Studies", href: "#" },
    { id: "news", label: "News", href: "#" },
    { id: "announcement", label: "Announcement", href: "#" },
    { id: "product", label: "Product", href: "#" },
];

/**
 * Vertical "line" category tabs (Untitled UI line style): a left accent line +
 * bold text on the selected item, unbold gray items that highlight pink on hover
 * (matching the nav). Pink accent throughout — no teal.
 */
const CategoryLineTabs = ({ items }: { items: { id: string; label: string }[] }) => {
    const [selected, setSelected] = useState(items[0]?.id);
    return (
        <ul className="flex w-full flex-col">
            {items.map((item) => {
                const isSelected = item.id === selected;
                return (
                    <li key={item.id}>
                        <button
                            type="button"
                            onClick={() => setSelected(item.id)}
                            aria-current={isSelected ? "true" : undefined}
                            className={cx(
                                "flex w-full cursor-pointer items-center border-l-2 py-2.5 pr-3 pl-4 text-md transition duration-100 ease-linear outline-focus-ring focus-visible:outline-2 focus-visible:-outline-offset-2",
                                isSelected ? "border-[#DC438C] font-bold text-[#DC438C]" : "border-transparent font-normal text-tertiary hover:text-[#DC438C]",
                            )}
                        >
                            {item.label}
                        </button>
                    </li>
                );
            })}
        </ul>
    );
};

const BlogHeaderSidebar02 = () => {
    const isDesktop = useBreakpoint("lg");
    const [selectedTabIndex, setSelectedTabIndex] = useState(1);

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
                <div className="flex flex-col gap-12 md:flex-row md:gap-16">
                    <div className="flex w-full flex-col items-stretch md:max-w-70 md:gap-8">
                        <Input aria-label="Search" placeholder="Search" size="lg" icon={SearchLg} wrapperClassName="hidden md:flex" />
                        <div className="flex flex-col gap-5">
                            <p className="hidden text-sm font-semibold text-brand-secondary md:block">Blog categories</p>
                            <NativeSelect
                                aria-label="Page tabs"
                                className="md:hidden"
                                value={categories[selectedTabIndex - 1].name}
                                onChange={(event) => setSelectedTabIndex(categories.findIndex((tab) => tab.name === event.target.value))}
                                options={categories.map((tab) => ({ label: tab.name, value: tab.name }))}
                            />
                            <div className="hidden w-full flex-1 self-start overflow-auto md:flex md:self-auto">
                                <CategoryLineTabs items={tabs} />
                            </div>
                        </div>
                    </div>
                    <ul className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-2">
                        {articles.slice(0, 9).map((article) => (
                            <li
                                key={article.id}
                                className={cx(
                                    article.isFeatured && "lg:col-span-2 lg:flex-row",
                                    "flex flex-col gap-6 md:gap-8",
                                    !isDesktop && "nth-[n+7]:hidden",
                                )}
                            >
                                {article.isFeatured ? (
                                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center xl:gap-8">
                                        <a href={article.href} className="shrink-0 overflow-hidden rounded-2xl" tabIndex={-1}>
                                            <img src={article.thumbnailUrl} alt={article.title} className="h-55 w-full object-cover transition duration-100 ease-linear hover:scale-105 md:aspect-square md:h-auto lg:w-105" />
                                        </a>

                                        <div className="flex flex-col gap-6">
                                            <div className="flex flex-col gap-4">
                                                <BadgeGroup addonText={article.category.name} size="md" theme="light" color="brand" iconTrailing>
                                                    {article.readingTime}
                                                </BadgeGroup>
                                                <div className="flex flex-col gap-2 xl:gap-3">
                                                    <a
                                                        href={article.category.href}
                                                        className="flex justify-between gap-x-4 rounded-md text-xl font-extrabold text-primary outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2 md:text-display-sm"
                                                    >
                                                        {article.title}
                                                    </a>

                                                    <p className="line-clamp-2 text-md text-tertiary xl:line-clamp-4">{article.summary}</p>
                                                </div>
                                            </div>

                                            <p className="text-sm text-tertiary">{toMonthYear(article.publishedAt)}</p>
                                        </div>
                                    </div>
                                ) : (
                                    <BlogThumbnailCard article={article} />
                                )}
                            </li>
                        ))}
                    </ul>
                </div>

                <PaginationPageMinimalCenter />
            </main>
        </div>
    );
};

const WebflowPicksBlogDirectory = () => {
    return (
        <div className="bg-[#f9f7f3]">
            <NimbusHeader />

            <BlogHeaderSidebar02 />

            <NimbusFooter />
        </div>
    );
};

export default WebflowPicksBlogDirectory;
