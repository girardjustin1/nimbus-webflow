import { useState } from "react";
import { Collection, Tab, TabList, TabPanel, Tabs } from "react-aria-components";
import { Avatar } from "@/components/base/avatar/avatar";
import { Button } from "@/components/base/buttons/button";

/** Real quotes from the live blog, word for word. Photos only where the live site shows one. */
const reviews: Array<{ id: string; company: string; quote: string; author: { name: string; avatarUrl?: string; role: string } }> = [
    {
        id: "review-01",
        company: "Nimbus",
        quote: "Most stacks add demand by adding architecture — another SDK, another wrapper, another auction running quietly off to the side. That’s backwards. The job is to let more demand compete without making the system heavier or less fair.",
        author: {
            name: "Kristen Smith",
            avatarUrl: "news/people/kristen-smith.jpg",
            role: "Chief Product Officer",
        },
    },
    {
        id: "review-02",
        company: "Audiomack",
        quote: "The Nimbus team works like an extension of ours. When we want to test a placement, adjust a floor, or dig into a demand question, we get an answer the same day — that’s not something we’ve had from other vendors.",
        author: {
            name: "Matt Cunha",
            role: "VP of Revenue",
        },
    },
    {
        id: "review-03",
        company: "Tumblr",
        quote: "Moving to full-stack mediation helped us better align our monetization infrastructure with the scale and complexity of Tumblr’s mobile experience — and the results have been significant.",
        author: {
            name: "Julia Wilson",
            avatarUrl: "news/people/julia-wilson.jpg",
            role: "",
        },
    },
    {
        id: "review-04",
        company: "Weatherbug",
        quote: "We can attribute a 17% boost in eCPMs to adding Nimbus to our stack. We already had two headers in place, which makes the 17% bump that much more impressive.",
        author: {
            name: "Ed Arrandale",
            role: "VP of Revenue and Operations",
        },
    },
    {
        id: "review-05",
        company: "Tumblr",
        quote: "We quickly unlocked incremental demand without needing deep partner integrations, and the reporting pipelines were easy to set up.",
        author: {
            name: "Carolina Wagner",
            avatarUrl: "news/people/carolina-wagner.jpg",
            role: "",
        },
    },
];

export const TestimonialSimpleCentered03 = () => {
    const [selectedReviewIndex, setSelectedReviewIndex] = useState(2);

    return (
        <Tabs
            selectedKey={reviews[selectedReviewIndex].id}
            onSelectionChange={(value) => setSelectedReviewIndex(reviews.findIndex((review) => review.id === value))}
        >
            <section className="bg-primary py-16 md:py-24">
                <div className="mx-auto max-w-container px-4 md:px-8">
                    <div className="flex flex-col items-center gap-10 md:gap-12">
                        {/* The tablist has order-last because React Aria gives a warning when a tablist is rendered before the tabpanels. */}
                        <TabList className="order-last hidden grid-cols-5 justify-items-center gap-8 md:grid" items={reviews}>
                            {(review) => (
                                <Tab className="cursor-pointer rounded-full opacity-40 outline-hidden transition duration-100 ease-linear hover:opacity-100 data-selected:opacity-100">
                                    <Avatar src={review.author.avatarUrl} alt={review.author.name} size="lg" />
                                </Tab>
                            )}
                        </TabList>

                        <Collection items={reviews}>
                            {(review) => (
                                <TabPanel className="flex flex-col gap-8 text-center">
                                    <blockquote className="text-display-sm font-medium text-balance text-primary md:text-display-md lg:text-display-lg">
                                        {review.quote}
                                    </blockquote>
                                    <figcaption className="flex justify-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <Avatar border src={review.author.avatarUrl} alt={review.author.name} size="lg" />
                                            <div className="flex flex-col gap-1">
                                                <p className="text-lg font-semibold text-primary">{review.author.name}</p>
                                                <cite className="text-md text-tertiary not-italic">
                                                    {[review.author.role, review.company].filter(Boolean).join(", ")}
                                                </cite>
                                            </div>
                                        </div>
                                    </figcaption>
                                </TabPanel>
                            )}
                        </Collection>

                        <div className="flex w-full items-center justify-between md:hidden">
                            <Button
                                aria-label="See previous review"
                                color="link-color"
                                className="text-quaternary md:hidden"
                                onClick={() => setSelectedReviewIndex(selectedReviewIndex == 0 ? reviews.length - 1 : selectedReviewIndex - 1)}
                            >
                                <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
                                    <path
                                        d="M36.8055 9.99989H3.19434M3.19434 9.99989L9.99989 16.8054M3.19434 9.99989L9.99989 3.19434"
                                        stroke="currentColor"
                                        strokeWidth="1.66667"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </Button>

                            <div className="text-center">
                                <p className="text-md font-semibold text-primary">{reviews[selectedReviewIndex].author.name}</p>
                                <p className="text-sm text-tertiary">{reviews[selectedReviewIndex].company}</p>
                            </div>

                            <Button
                                aria-label="See next review"
                                className="md:hidden"
                                color="link-color"
                                onClick={() => setSelectedReviewIndex(selectedReviewIndex == reviews.length - 1 ? 0 : selectedReviewIndex + 1)}
                            >
                                <svg aria-hidden="true" className="h-5 w-10 rotate-180 text-quaternary" viewBox="0 0 40 20" fill="none">
                                    <path
                                        d="M36.8055 9.99989H3.19434M3.19434 9.99989L9.99989 16.8054M3.19434 9.99989L9.99989 3.19434"
                                        stroke="currentColor"
                                        strokeWidth="1.66667"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </Tabs>
    );
};
