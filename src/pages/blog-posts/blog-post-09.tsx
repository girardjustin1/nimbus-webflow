import type { ComponentProps, FC } from "react";
import { ArrowUpRight, Check, Copy01, Send01 } from "@untitledui/icons";
import { BadgeGroup } from "@/components/base/badges/badge-groups";
import type { BadgeColor } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { Form } from "@/components/base/form/form";
import { Input } from "@/components/base/input/input";
import { FeaturedIcon } from "@/components/foundations/featured-icon/featured-icon";
import { Facebook, LinkedIn, X } from "@/components/foundations/social-icons";
import { NimbusHeader } from "@/components/marketing/nimbus-header";
import { ArticleBody } from "@/pages/blog/article-body";
import { nimbusArticles, type NimbusArticle } from "@/content/blog/nimbus-articles";
import { NimbusFooter } from "@/components/marketing/nimbus-footer";
import { SectionDivider } from "@/components/shared-assets/section-divider";
import { useClipboard } from "@/hooks/use-clipboard";
import { cx } from "@/utils/cx";
import { isSameTitle } from "@/utils/is-same-title";

const BlobSubscribeCard = ({ icon, title, description }: { icon: FC<{ className?: string }>; title: string; description: string }) => (
    <Form
        onSubmit={(e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.currentTarget));
            console.log("Form data:", data);
        }}
        className="flex flex-col gap-8 self-start rounded-2xl bg-secondary p-6 shadow-xs ring-1 ring-secondary ring-inset md:p-8"
    >
        <FeaturedIcon icon={icon} color="gray" theme="modern" size="xl" />
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-1">
                <h2 className="text-xl font-semibold text-primary">{title}</h2>
                <p className="text-md text-tertiary">{description}</p>
            </div>
            <div className="flex flex-col gap-4">
                <Input
                    isRequired
                    size="lg"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    hint={
                        <span>
                            Read about our{" "}
                            <a
                                href="#"
                                className="rounded-xs underline underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                            >
                                privacy policy
                            </a>
                            .
                        </span>
                    }
                />
                <Button type="submit" size="xl">
                    Subscribe
                </Button>
            </div>
        </div>
    </Form>
);

const ContentLargeImage03 = ({ article }: { article: NimbusArticle }) => {
    const { copied, copy } = useClipboard();

    return (
        <div className="bg-[#f9f7f3]">
            <div className="mx-auto max-w-container px-4 py-16 md:px-8 md:py-24">
                <div className="w-full max-w-3xl">
                    <BadgeGroup size="md" addonText={article.category.name} color="brand" theme="light" className="pr-3" iconTrailing={null}>
                        {article.readingTime}
                    </BadgeGroup>

                    <h1 className="mt-4 text-display-md font-extrabold text-primary md:text-display-lg">{article.title}</h1>
                    <p className="mt-4 text-lg text-tertiary md:mt-6 md:text-xl">{article.summary}</p>
                </div>
                <div className="mt-16 w-full">
                    <img src={article.heroImage} alt={article.heroImageAlt} className="h-60 w-full object-cover md:h-160" />
                    <div className="mt-8 flex items-start justify-between gap-24">
                        <dl className="flex gap-12 md:gap-12">
                            <div>
                                <dt className="text-sm font-semibold text-brand-secondary">Written by</dt>
                                <dd className="mt-3 text-lg font-medium text-primary">{article.author.name}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-semibold text-brand-secondary">Published on</dt>
                                <dd className="mt-3 text-lg font-medium text-primary">{article.publishedAt}</dd>
                            </div>
                        </dl>

                        <div className="hidden gap-3 md:flex">
                            <Button color="secondary" size="md" onClick={() => copy("https://www.untitledui.com/")} iconLeading={copied ? Check : Copy01}>
                                {copied ? "Copied" : "Copy link"}
                            </Button>
                            <Button color="secondary" size="md" className="text-fg-quaternary" iconLeading={X} />
                            <Button color="secondary" size="md" className="text-fg-quaternary" iconLeading={Facebook} />
                            <Button color="secondary" size="md" className="text-fg-quaternary" iconLeading={LinkedIn} />
                        </div>
                    </div>
                </div>
            </div>
            <div className="mx-auto max-w-container px-4 pb-16 md:px-8 md:pb-24">
                <div className="mx-auto flex max-w-180 flex-col justify-center gap-12 md:items-start lg:max-w-none lg:flex-row lg:gap-24">
                    <ArticleBody blocks={article.body} className="max-w-none" />
                    <div className="lg:max-w-sm lg:min-w-85">
                        <BlobSubscribeCard
                            icon={Send01}
                            title="Weekly newsletter"
                            description="No spam. Just the latest releases and tips, interesting articles, and exclusive interviews in your inbox every week."
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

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

const Simple02Vertical = ({
    article,
    badgeTheme = "light",
    imageClassName,
}: {
    article: Article;
    badgeTheme?: ComponentProps<typeof BadgeGroup>["theme"];
    imageClassName?: string;
}) => (
    <article className="flex flex-col gap-4">
        <a href={article.href} className="overflow-hidden" tabIndex={-1}>
            <img src={article.thumbnailUrl} alt={article.title} className={cx("aspect-[1.5] w-full object-cover", imageClassName)} />
        </a>

        <div className="flex flex-col gap-5">
            <div className="flex flex-col items-start gap-3">
                <BadgeGroup addonText={article.category.name} size="md" theme={badgeTheme} color="brand" className="pr-3" iconTrailing={null}>
                    {article.readingTime}
                </BadgeGroup>
                <div className="flex flex-col gap-1">
                    <a
                        href={article.category.href}
                        className="flex justify-between gap-x-4 rounded-md text-lg font-semibold text-primary outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                        {article.title}
                        <ArrowUpRight className="mt-0.5 size-6 shrink-0 text-fg-quaternary" aria-hidden="true" />
                    </a>
                    <p className="line-clamp-2 text-md text-tertiary md:line-clamp-none">{article.summary}</p>
                </div>
            </div>

            <time className="block text-sm text-tertiary">{article.publishedAt}</time>
        </div>
    </article>
);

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

const BlogSectionSplitLayout01 = ({ currentTitle }: { currentTitle?: string }) => {
    return (
        <section className="bg-[#f9f7f3] py-16 md:py-24">
            <div className="mx-auto flex max-w-container flex-col gap-x-16 gap-y-12 px-4 md:px-8 lg:flex-row">
                <div className="w-full max-w-100">
                    <p className="text-sm font-semibold text-brand-secondary md:text-md">Latest</p>

                    <h2 className="mt-3 text-display-sm font-extrabold text-primary md:text-display-md">From the blog</h2>
                    <p className="mt-4 text-lg text-tertiary md:mt-5">Monetization strategy, product deep-dives, and ad-tech insights.</p>
                    <div className="mt-12 hidden flex-col gap-3 md:mt-8 md:flex md:flex-row">
                        <Button size="xl">View all posts</Button>
                    </div>
                </div>

                <ul className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:col-span-3">
                    {articles.filter((item) => !isSameTitle(item.title, currentTitle)).slice(0, 2).map((article) => (
                        <li key={article.id} className="flex flex-col gap-5">
                            <Simple02Vertical article={article} />
                        </li>
                    ))}
                </ul>

                <div className="flex flex-col gap-3 md:hidden">
                    <Button size="xl">View all posts</Button>
                </div>
            </div>
        </section>
    );
};



const BlogPost09 = ({ article = nimbusArticles[0] }: { article?: NimbusArticle }) => {
    return (
        <div className="bg-[#f9f7f3]">
            <NimbusHeader />

            <ContentLargeImage03 article={article} />

            <SectionDivider />

            <BlogSectionSplitLayout01 currentTitle={article.title} />

            <NimbusFooter />
        </div>
    );
};

export default BlogPost09;
