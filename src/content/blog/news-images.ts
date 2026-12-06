/** The imagery published on nimbus.co/news, copied into /public/news. Generated list: keep it in step with that folder. */
export type NewsImageGroup = "Thumbnails" | "Article heroes" | "Inline figures" | "Quoted people";

export interface NewsImage {
    /** File name without its extension, e.g. "floors". */
    slug: string;
    group: NewsImageGroup;
    /** Path under /public, written without a leading slash so it also works on GitHub Pages. */
    file: string;
    label: string;
    alt: string;
    width: number;
    height: number;
}

export const newsImages: NewsImage[] = [
    { slug: "amazon", group: "Thumbnails", file: "news/thumbnails/amazon.jpg", label: "Amazon partnership", alt: "The Nimbus and Amazon logos side by side", width: 1600, height: 858 },
    { slug: "audiomack", group: "Thumbnails", file: "news/thumbnails/audiomack.jpg", label: "Audiomack case study", alt: "A hand holding a phone running the Audiomack app", width: 1400, height: 792 },
    { slug: "blocking", group: "Thumbnails", file: "news/thumbnails/blocking.jpg", label: "Blocking", alt: "A blocked-content list with a block symbol", width: 1400, height: 792 },
    { slug: "data-policy", group: "Thumbnails", file: "news/thumbnails/data-policy.jpg", label: "Data policy", alt: "A policy document with a shield", width: 1400, height: 792 },
    { slug: "discrepancy", group: "Thumbnails", file: "news/thumbnails/discrepancy.jpg", label: "Discrepancy", alt: "Two overlapping circles that do not line up", width: 1400, height: 792 },
    { slug: "dynamic-unit", group: "Thumbnails", file: "news/thumbnails/dynamic-unit.jpg", label: "Dynamic Unit", alt: "The Nimbus Dynamic Unit shown in three app layouts", width: 1400, height: 792 },
    { slug: "floors", group: "Thumbnails", file: "news/thumbnails/floors.jpg", label: "Floors", alt: "Arrows for winning bids rising above a price floor line", width: 1400, height: 792 },
    { slug: "google", group: "Thumbnails", file: "news/thumbnails/google.jpg", label: "Google partnership", alt: "The Nimbus and Google logos side by side", width: 1600, height: 858 },
    { slug: "meta", group: "Thumbnails", file: "news/thumbnails/meta.jpg", label: "Meta partnership", alt: "The Nimbus and Meta logos side by side", width: 1600, height: 858 },
    { slug: "moloco", group: "Thumbnails", file: "news/thumbnails/moloco.jpg", label: "Moloco partnership", alt: "The Nimbus and Moloco logos side by side", width: 1400, height: 792 },
    { slug: "nimbus-3-0", group: "Thumbnails", file: "news/thumbnails/nimbus-3-0.jpg", label: "Nimbus SDK 3.0", alt: "The number 3.0 with confetti, announcing Nimbus SDK 3.0", width: 1400, height: 792 },
    { slug: "nimbus-and-aws", group: "Thumbnails", file: "news/thumbnails/nimbus-and-aws.jpg", label: "AWS Founder Spotlight", alt: "Three people talking in the AWS Founder Spotlight on Timehop and Nimbus", width: 1600, height: 896 },
    { slug: "nimbus-plus", group: "Thumbnails", file: "news/thumbnails/nimbus-plus.jpg", label: "Nimbus Plus", alt: "The Nimbus Plus cloud with its benefits around it", width: 1600, height: 858 },
    { slug: "prebid", group: "Thumbnails", file: "news/thumbnails/prebid.jpg", label: "Prebid on Nimbus", alt: "The Nimbus and Prebid logos side by side", width: 1400, height: 792 },
    { slug: "render-rate", group: "Thumbnails", file: "news/thumbnails/render-rate.jpg", label: "Render rate", alt: "Two phones, one showing an ad and one showing a broken ad", width: 1400, height: 792 },
    { slug: "reviews", group: "Thumbnails", file: "news/thumbnails/reviews.jpg", label: "Reviews and ad quality", alt: "A phone surrounded by review stars", width: 1400, height: 792 },
    { slug: "tumblr", group: "Thumbnails", file: "news/thumbnails/tumblr.jpg", label: "Tumblr case study", alt: "Hands holding a phone running the Tumblr app", width: 1400, height: 792 },
    { slug: "unified-auction", group: "Thumbnails", file: "news/thumbnails/unified-auction.jpg", label: "Unified auction", alt: "Bids of different prices rising from an auction board", width: 1400, height: 792 },
    { slug: "weatherbug", group: "Thumbnails", file: "news/thumbnails/weatherbug.jpg", label: "WeatherBug case study", alt: "A hand holding a phone running the WeatherBug app", width: 1400, height: 792 },
    { slug: "amazon", group: "Article heroes", file: "news/heroes/amazon.jpg", label: "Amazon partnership", alt: "The Nimbus and Amazon logos side by side", width: 1600, height: 858 },
    { slug: "audiomack", group: "Article heroes", file: "news/heroes/audiomack.jpg", label: "Audiomack case study", alt: "A hand holding a phone running the Audiomack app", width: 1400, height: 792 },
    { slug: "blocking", group: "Article heroes", file: "news/heroes/blocking.jpg", label: "Blocking", alt: "A blocked-content list with a block symbol", width: 1400, height: 792 },
    { slug: "discrepancy", group: "Article heroes", file: "news/heroes/discrepancy.jpg", label: "Discrepancy", alt: "Two overlapping circles that do not line up", width: 1400, height: 792 },
    { slug: "dynamic-unit", group: "Article heroes", file: "news/heroes/dynamic-unit.jpg", label: "Dynamic Unit", alt: "The Nimbus Dynamic Unit shown in three app layouts", width: 1400, height: 792 },
    { slug: "floors", group: "Article heroes", file: "news/heroes/floors.jpg", label: "Floors", alt: "Arrows for winning bids rising above a price floor line", width: 1400, height: 792 },
    { slug: "google", group: "Article heroes", file: "news/heroes/google.jpg", label: "Google partnership", alt: "The Nimbus and Google logos side by side", width: 1600, height: 858 },
    { slug: "meta", group: "Article heroes", file: "news/heroes/meta.jpg", label: "Meta partnership", alt: "The Nimbus and Meta logos side by side", width: 1600, height: 858 },
    { slug: "moloco", group: "Article heroes", file: "news/heroes/moloco.jpg", label: "Moloco partnership", alt: "The Nimbus and Moloco logos side by side", width: 1400, height: 792 },
    { slug: "nimbus-3-0", group: "Article heroes", file: "news/heroes/nimbus-3-0.jpg", label: "Nimbus SDK 3.0", alt: "The number 3.0 with confetti, announcing Nimbus SDK 3.0", width: 1400, height: 792 },
    { slug: "nimbus-plus", group: "Article heroes", file: "news/heroes/nimbus-plus.jpg", label: "Nimbus Plus", alt: "The Nimbus Plus cloud with its benefits around it", width: 1600, height: 858 },
    { slug: "prebid", group: "Article heroes", file: "news/heroes/prebid.jpg", label: "Prebid on Nimbus", alt: "The Nimbus and Prebid logos side by side", width: 1400, height: 792 },
    { slug: "render-rate", group: "Article heroes", file: "news/heroes/render-rate.jpg", label: "Render rate", alt: "Two phones, one showing an ad and one showing a broken ad", width: 1400, height: 792 },
    { slug: "reviews", group: "Article heroes", file: "news/heroes/reviews.jpg", label: "Reviews and ad quality", alt: "A phone surrounded by review stars", width: 1400, height: 792 },
    { slug: "tumblr", group: "Article heroes", file: "news/heroes/tumblr.jpg", label: "Tumblr case study", alt: "Hands holding a phone running the Tumblr app", width: 1400, height: 792 },
    { slug: "unified-auction", group: "Article heroes", file: "news/heroes/unified-auction.jpg", label: "Unified auction", alt: "Bids of different prices rising from an auction board", width: 1400, height: 792 },
    { slug: "weatherbug", group: "Article heroes", file: "news/heroes/weatherbug.jpg", label: "WeatherBug case study", alt: "A hand holding a phone running the WeatherBug app", width: 1400, height: 792 },
    { slug: "blocking-app-store-urls", group: "Inline figures", file: "news/inline/blocking-app-store-urls.png", label: "Blocking: store URLs", alt: "App store URLs with the app identifier highlighted", width: 812, height: 598 },
    { slug: "blocking-categories", group: "Inline figures", file: "news/inline/blocking-categories.png", label: "Blocking: categories", alt: "The Nimbus dashboard listing blocked categories", width: 1106, height: 1254 },
    { slug: "blocking-list", group: "Inline figures", file: "news/inline/blocking-list.png", label: "Blocking: list", alt: "A list of blocked items under a block symbol", width: 726, height: 446 },
    { slug: "blocking-search", group: "Inline figures", file: "news/inline/blocking-search.png", label: "Blocking: search", alt: "Searching block categories, with a Block button", width: 724, height: 416 },
    { slug: "broken-render", group: "Inline figures", file: "news/inline/broken-render.png", label: "Broken render", alt: "Two phones, one with a broken image and one still loading", width: 766, height: 830 },
    { slug: "discrepancy-table-wide", group: "Inline figures", file: "news/inline/discrepancy-table-wide.png", label: "Discrepancy table, wide", alt: "A wide report table with discrepancy columns circled", width: 2276, height: 594 },
    { slug: "discrepancy-table", group: "Inline figures", file: "news/inline/discrepancy-table.png", label: "Discrepancy table", alt: "A table comparing Nimbus and demand impressions and revenue", width: 1396, height: 476 },
    { slug: "render-rate-dashboard", group: "Inline figures", file: "news/inline/render-rate-dashboard.png", label: "Render rate dashboard", alt: "A Nimbus report of wins, impressions and render rate", width: 1084, height: 688 },
    { slug: "unified-auction-vs-waterfall", group: "Inline figures", file: "news/inline/unified-auction-vs-waterfall.png", label: "Unified auction vs. waterfall", alt: "A waterfall auction passing a request from partner to partner against a $3.00 floor", width: 541, height: 376 },
    { slug: "unified-auction", group: "Inline figures", file: "news/inline/unified-auction.png", label: "Unified auction diagram", alt: "Four partners bidding at once against a $3.00 floor, with the highest bid winning", width: 489, height: 376 },
    { slug: "kristen-smith", group: "Quoted people", file: "news/people/kristen-smith.jpg", label: "Kristen Smith, Nimbus", alt: "Kristen Smith, Chief Product Officer at Nimbus", width: 255, height: 256 },
    { slug: "julia-wilson", group: "Quoted people", file: "news/people/julia-wilson.jpg", label: "Julia Wilson, Tumblr", alt: "Julia Wilson of Tumblr", width: 128, height: 128 },
    { slug: "carolina-wagner", group: "Quoted people", file: "news/people/carolina-wagner.jpg", label: "Carolina Wagner, Tumblr", alt: "Carolina Wagner of Tumblr", width: 128, height: 128 },
];

/** The card-sized art, one per article. */
export const newsThumbnails = newsImages.filter((image) => image.group === "Thumbnails");
