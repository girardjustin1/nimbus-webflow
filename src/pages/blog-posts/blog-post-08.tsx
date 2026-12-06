import { ArrowUpRight, Check, Copy01, Link01 } from "@untitledui/icons";
import { BadgeGroup } from "@/components/base/badges/badge-groups";
import { Badge, type BadgeColor } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { Form } from "@/components/base/form/form";
import { Input } from "@/components/base/input/input";
import { Facebook, LinkedIn, X } from "@/components/foundations/social-icons";
import { NimbusHeader } from "@/components/marketing/nimbus-header";
import { ArticleBody } from "@/pages/blog/article-body";
import { nimbusArticles, type NimbusArticle } from "@/content/blog/nimbus-articles";
import { NimbusFooter } from "@/components/marketing/nimbus-footer";
import { SectionDivider } from "@/components/shared-assets/section-divider";
import { useClipboard } from "@/hooks/use-clipboard";
import { cx } from "@/utils/cx";
import { Avatar } from "@/components/base/avatar/avatar";
import { isSameTitle } from "@/utils/is-same-title";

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
        id: "article-3.5",
        title: "Impression Discrepancy Guidelines",
        summary: "What an impression discrepancy is, how to calculate one, and why gaps above the 10% industry standard deserve a closer look.",
        href: "#",
        category: { name: "Product", href: "#" },
        thumbnailUrl: "news/thumbnails/discrepancy.jpg",
        publishedAt: "September 2019",
        readingTime: "3 min read",
        tags: [
            { name: "Guides & Best Practices", color: "brand", href: "#" },
            { name: "Demand", color: "slate", href: "#" },
            { name: "Reporting & Transparency", color: "brand", href: "#" },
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





const ContentSplitImage03 = ({ article }: { article: NimbusArticle }) => {
    const { copied, copy } = useClipboard();

    return (
        <div className="bg-[#f9f7f3]">
            <div className="relative mx-auto grid max-w-container grid-cols-1 items-center gap-16 px-4 pb-16 md:grid-cols-2 md:gap-8 md:px-8 md:pt-16 md:pb-24">
                <div className="flex max-w-180 flex-col items-start">
                    <BadgeGroup size="md" addonText={article.category.name} color="brand" theme="modern" className="pr-3" iconTrailing={null}>
                        {article.readingTime}
                    </BadgeGroup>
                    <h1 className="mt-4 text-display-md font-extrabold text-primary md:text-display-lg">{article.title}</h1>
                    <p className="mt-4 text-lg text-tertiary md:mt-6 md:max-w-120 md:text-xl">{article.summary}</p>
                </div>

                <img src={article.heroImage} alt={article.heroImageAlt} className="order-first -ml-4 h-60 w-screen max-w-none object-cover md:order-1 md:ml-0 md:h-160 md:w-full md:max-w-full" />
            </div>

            <div className="mx-auto max-w-container px-4 pb-16 md:px-8 md:pb-24">
                <div className="mx-auto flex justify-center gap-16">
                    <div className="hidden w-70 flex-col gap-8 lg:flex">
                        <div className="w-full border-t border-secondary" />
                        <div className="flex flex-col gap-4">
                            <p className="text-md font-semibold text-brand-secondary">Table of contents</p>
                            <ul className="flex flex-col gap-3">
                                {[
                                    { title: "Introduction", href: "#" },
                                    { title: "Software and tools", href: "#" },
                                    { title: "Other resources", href: "#" },
                                    { title: "Conclusion", href: "#" },
                                ].map((item) => (
                                    <li key={item.title}>
                                        <Button href={item.href} size="lg" color="link-gray">
                                            {item.title}
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full border-t border-secondary" />
                        <div className="flex flex-col gap-6">
                            <p className="text-md font-semibold text-brand-secondary">Contributors</p>
                            <ul className="flex flex-col gap-6">
                                {[
                                    {
                                        name: "Marcus Bell",
                                        role: "Product Manager",
                                    },
                                    {
                                        name: "Dana Wolfe",
                                        role: "Product Manager",
                                    },
                                    {
                                        name: "Noah Frank",
                                        role: "Frontend Engineer",
                                    },
                                ].map((item) => (
                                    <li key={item.name}>
                                        <div className="flex items-center gap-3">
                                            <Avatar alt={item.name} size="lg" />
                                            <div>
                                                <p className="text-md font-semibold text-primary">{item.name}</p>
                                                <p className="text-md text-tertiary">{item.role}</p>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full border-t border-secondary" />
                        <Form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const data = Object.fromEntries(new FormData(e.currentTarget));
                                console.log("Form data:", data);
                            }}
                            className="flex flex-col gap-4"
                        >
                            <label htmlFor="email-input" className="text-md font-semibold text-brand-secondary">
                                Subscribe to our newsletter
                            </label>
                            <Input isRequired id="email-input" name="email" type="email" placeholder="Enter your email" size="lg" />
                            <Button type="submit" size="xl">
                                Subscribe
                            </Button>
                        </Form>
                        <div className="w-full border-t border-secondary" />
                        <div className="flex gap-3">
                            <Button color="secondary" size="md" iconLeading={Link01} />
                            <Button color="secondary" size="md" className="text-fg-quaternary" iconLeading={X} />
                            <Button color="secondary" size="md" className="text-fg-quaternary" iconLeading={Facebook} />
                            <Button color="secondary" size="md" className="text-fg-quaternary" iconLeading={LinkedIn} />
                        </div>
                    </div>

                    <div className="max-w-prose lg:max-w-180">
                        <ArticleBody blocks={article.body} className="mx-auto max-w-none" />

                        <div className="flex flex-col items-start justify-between gap-y-8 lg:hidden lg:flex-row">
                            <div className="flex flex-col gap-6">
                                <p className="text-md font-semibold text-brand-secondary">Contributors</p>
                                <ul className="flex flex-col gap-6">
                                    {[
                                        {
                                            name: "Marcus Bell",
                                            role: "Product Manager",
                                        },
                                        {
                                            name: "Dana Wolfe",
                                            role: "Product Manager",
                                        },
                                        {
                                            name: "Noah Frank",
                                            role: "Frontend Engineer",
                                        },
                                    ].map((item) => (
                                        <li key={item.name}>
                                            <div className="flex items-center gap-3">
                                                <Avatar alt={item.name} size="lg" />
                                                <div>
                                                    <p className="text-md font-semibold text-primary">{item.name}</p>
                                                    <p className="text-md text-tertiary">{item.role}</p>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex gap-3">
                                <Button color="secondary" size="md" onClick={() => copy("https://www.untitledui.com/")} iconLeading={copied ? Check : Copy01} />
                                <Button color="secondary" size="md" className="text-fg-quaternary" iconLeading={X} />
                                <Button color="secondary" size="md" className="text-fg-quaternary" iconLeading={Facebook} />
                                <Button color="secondary" size="md" className="text-fg-quaternary" iconLeading={LinkedIn} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Simple03Vertical = ({
    article,
    imageClassName,
    titleClassName,
    className,
}: {
    article: Article;
    imageClassName?: string;
    titleClassName?: string;
    className?: string;
}) => (
    <article className={cx("flex flex-col gap-4", className)}>
        <a href={article.href} className="overflow-hidden rounded-2xl" tabIndex={-1}>
            <img src={article.thumbnailUrl} alt={article.title} className={cx("aspect-[1.5] w-full object-cover", imageClassName)} />
        </a>

        <div className="flex flex-col gap-6">
            <div className="flex flex-col items-start gap-2">
                <p className="text-sm font-semibold text-brand-secondary"><time>{article.publishedAt}</time></p>
                <div className="flex w-full flex-col gap-1">
                    <a
                        href={article.category.href}
                        className={cx(
                            "flex justify-between gap-x-4 rounded-md text-lg font-semibold text-primary outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2",
                            titleClassName,
                        )}
                    >
                        {article.title}
                        <ArrowUpRight className="mt-0.5 size-6 shrink-0 text-fg-quaternary" aria-hidden="true" />
                    </a>
                    <p className="line-clamp-2 text-md text-tertiary">{article.summary}</p>
                </div>
            </div>

            <div className="flex gap-2">
                {article.tags.map((tag) => (
                    <a key={tag.name} href={tag.href} className="rounded-xl outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2">
                        <Badge color={tag.color} size="md">
                            {tag.name}
                        </Badge>
                    </a>
                ))}
            </div>
        </div>
    </article>
);

const BlogSectionSimpleCenterAligned01 = ({ currentTitle }: { currentTitle?: string }) => {
    return (
        <section className="bg-[#f9f7f3] py-16 md:py-24">
            <div className="mx-auto max-w-container px-4 md:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-sm font-semibold text-brand-secondary md:text-md">Latest posts</p>

                    <h2 className="mt-3 text-display-sm font-extrabold text-primary md:text-display-md">Nimbus blog</h2>
                    <p className="mt-4 text-lg text-tertiary md:mt-5 md:text-xl">Interviews, tips, guides, industry best practices, and news.</p>
                </div>

                <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:mt-16 md:grid-cols-2 md:gap-y-16 lg:grid-cols-3">
                    {articles.filter((item) => !isSameTitle(item.title, currentTitle)).slice(0, 3).map((article) => (
                        <li key={article.id}>
                            <Simple03Vertical article={article} />
                        </li>
                    ))}
                </ul>

                <div className="mt-12 flex flex-col justify-center gap-3 md:mt-16 md:flex-row">
                    <Button size="xl">View all posts</Button>
                </div>
            </div>
        </section>
    );
};





const BlogPost08 = ({ article = nimbusArticles[0] }: { article?: NimbusArticle }) => {
    return (
        <div className="bg-[#f9f7f3]">
            <NimbusHeader />

            <ContentSplitImage03 article={article} />

            <SectionDivider />

            <BlogSectionSimpleCenterAligned01 currentTitle={article.title} />

            <SectionDivider />



            <NimbusFooter />
        </div>
    );
};

export default BlogPost08;
