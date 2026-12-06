import { type ComponentProps, type FC } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@untitledui/icons";
import { Carousel } from "@/components/application/carousel/carousel-base";
import { PaginationPageDefault } from "@/components/application/pagination/pagination";
import { Badge, type BadgeColor } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { Form } from "@/components/base/form/form";
import { Input } from "@/components/base/input/input";
import { NimbusHeader } from "@/components/marketing/nimbus-header";
import { NimbusFooter } from "@/components/marketing/nimbus-footer";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { cx } from "@/utils/cx";
import { isReactComponent } from "@/utils/is-react-component";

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
    <div className={cx("flex flex-col gap-4", className)}>
        <a href={article.href} className="overflow-hidden rounded-2xl" tabIndex={-1}>
            <img src={article.thumbnailUrl} alt={article.title} className={cx("aspect-[1.5] w-full object-cover", imageClassName)} />
        </a>

        <div className="flex flex-col gap-6">
            <div className="flex flex-col items-start gap-2">
                <p className="text-sm font-semibold text-brand-secondary">{article.publishedAt}</p>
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
    </div>
);

const BlogHeaderFeaturedPost03 = () => {
    const isDesktop = useBreakpoint("lg");
    const featuredArticle = articles[0];

    return (
        <div className="bg-[#f9f7f3]">
            <section className="bg-[#f9f7f3] py-16 md:py-24">
                <div className="mx-auto max-w-container px-4 md:px-8">
                    <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
                        <span className="text-sm font-semibold text-brand-secondary md:text-md">Nimbus blog</span>
                        <h2 className="mt-3 text-display-md font-extrabold text-primary md:text-display-lg">Insights for in-app publishers</h2>
                        <p className="mt-4 text-lg text-tertiary md:mt-6 md:text-xl">Monetization strategy, product deep-dives, and ad-tech insights.</p>
                        <Form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const data = Object.fromEntries(new FormData(e.currentTarget));
                                console.log("Form data:", data);
                            }}
                            className="mt-8 grid w-full grid-cols-1 items-start gap-4 sm:mt-12 sm:w-auto sm:grid-cols-[335px_max-content]"
                        >
                            <div className="flex flex-col gap-1.5">
                                <Input isRequired name="email" type="email" size="lg" placeholder="Enter your email" wrapperClassName="py-0.5" />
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
                            <Button type="submit" size="xl">
                                Get started
                            </Button>
                        </Form>
                    </div>
                </div>
            </section>

            <main className="mx-auto flex w-full max-w-container flex-col gap-y-12 px-4 pb-16 md:gap-y-16 md:px-8 md:pb-24">
                <Simple03Vertical article={featuredArticle} titleClassName="lg:text-display-xs" />

                <ul className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                    {articles.slice(1, 7).map((article) => (
                        <li key={article.id} className={cx(!isDesktop && "nth-[n+6]:hidden")}>
                            <Simple03Vertical article={article} />
                        </li>
                    ))}
                </ul>

                <PaginationPageDefault />
            </main>
        </div>
    );
};

type RoundButtonProps = ComponentProps<typeof Button> & {
    icon?: FC<{ className?: string }>;
};

const RoundButton = ({ icon: Icon, ...props }: RoundButtonProps) => {
    return (
        <Button
            {...props}
            color="link-gray"
            className={cx(
                "group flex size-12 items-center justify-center rounded-full bg-primary ring-1 ring-secondary backdrop-blur transition duration-100 ease-linear ring-inset hover:bg-secondary md:size-14",
                props.className,
            )}
        >
            {props.children ??
                (isReactComponent(Icon) ? (
                    <Icon className="size-5 text-fg-quaternary transition-inherit-all group-hover:text-fg-quaternary_hover md:size-6" />
                ) : null)}
        </Button>
    );
};

const BlogSectionCarouselLayout02 = () => {
    return (
        <section className="overflow-hidden bg-secondary py-16 md:py-24">
            <div className="mx-auto max-w-container px-4 md:px-8">
                <div className="flex flex-col items-start justify-between lg:flex-row">
                    <div className="max-w-3xl">
                        <h2 className="text-display-sm font-extrabold text-primary md:text-display-md">Latest posts</h2>
                        <p className="mt-4 text-lg text-tertiary md:mt-5 md:text-xl">The latest news, technologies, and resources from our team.</p>
                    </div>

                    <div className="hidden gap-3 lg:flex">
                        <Button size="xl">View all posts</Button>
                    </div>
                </div>

                <Carousel.Root className="mt-12 md:mt-16" opts={{ align: "start" }}>
                    <Carousel.Content overflowHidden={false} className="gap-6 pr-4 md:gap-8 md:pr-8">
                        {articles.slice(0, 4).map((article) => (
                            <Carousel.Item key={article.id} className="max-w-xs md:max-w-96">
                                <Simple03Vertical article={article} />
                            </Carousel.Item>
                        ))}
                    </Carousel.Content>
                    <div className="mt-8 flex gap-4 md:gap-8">
                        <Carousel.PrevTrigger asChild>
                            <RoundButton icon={ArrowLeft} />
                        </Carousel.PrevTrigger>
                        <Carousel.NextTrigger asChild>
                            <RoundButton icon={ArrowRight} />
                        </Carousel.NextTrigger>
                    </div>
                </Carousel.Root>

                <div className="mt-12 flex flex-col gap-3 lg:hidden">
                    <Button size="xl">View all posts</Button>
                </div>
            </div>
        </section>
    );
};



const BlogPage05 = () => {
    return (
        <div className="bg-[#f9f7f3]">

            <NimbusHeader />

            <BlogHeaderFeaturedPost03 />

            <BlogSectionCarouselLayout02 />


            <NimbusFooter />
        </div>
    );
};

export default BlogPage05;
