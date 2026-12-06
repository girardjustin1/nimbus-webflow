import { Check, Copy01 } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { Facebook, LinkedIn, X } from "@/components/foundations/social-icons";
import { useClipboard } from "@/hooks/use-clipboard";
import { Avatar } from "@/components/base/avatar/avatar";

export const ContentSectionRichText01 = () => {
    const { copy, copied } = useClipboard();

    return (
        <section className="bg-primary py-16 md:py-24">
            <div className="mx-auto max-w-container px-4 md:px-8">
                <div className="mx-auto max-w-prose md:max-w-180">
                    <div className="mx-auto prose md:prose-lg">
                        <p className="lead">
                            In-app bidding gave publishers a better auction. It also handed pricing leverage to the buy side in ways that are easy to miss.
                        </p>
                        <hr />
                        <p>
                            DSPs are optimized to spend as little as possible for the same outcome. That is not bad behavior — it is literally their job. Bidding
                            algorithms learn the minimum price your inventory will accept, and without resistance, they will find it. The result is a market that
                            drifts steadily toward the lowest tolerable price, one fractional bid adjustment at a time.
                        </p>
                        <p>
                            Floors are how publishers push back. Used well, they are one of the few levers in programmatic that the publisher controls
                            completely.
                        </p>

                        <h2>What a floor actually does</h2>
                        <p>
                            A floor is a minimum price for your inventory: bids below it don’t win, no matter what. That sounds simple, but its real function is
                            behavioral. A floor tells bidding algorithms that the discount-hunting stops here, which restores competitive pressure that bid
                            shading quietly removes. Floors keep DSPs honest.
                        </p>
                        <p>
                            The objection is always the same: won’t floors cost me fill? Sometimes, yes — that is the tradeoff being managed. A floor set too
                            high costs impressions. A floor set too low (or not set at all) costs price. The job is finding the level where the pricing gain
                            outweighs the fill loss, and that level is discovered, not declared.
                        </p>

                        <figure>
                            <img
                                className="h-60 w-full object-cover md:h-120"
                                src="news/heroes/floors.jpg"
                                alt="Arrows for winning bids rising above a price floor line"
                            />
                            <figcaption>
                                <span>Winning bids clearing a price floor.</span>
                            </figcaption>
                        </figure>

                        <h2>Granularity is what makes floors work</h2>
                        <p>
                            A single global floor is a blunt instrument, because inventory value isn’t uniform. The same placement commands different prices by
                            geography, by ad format, by size — and treating it all identically means underpricing your best impressions to protect your weakest
                            ones.
                        </p>
                        <p>
                            Nimbus flooring is built for that granularity. Publishers can set and adjust floors across the dimensions where value actually
                            varies, including geo, ad type, and size, and refine them as reporting reveals what each slice of inventory commands. Identified and
                            anonymous traffic behave differently in the auction as well, and your flooring strategy can account for that difference.
                        </p>

                        <figure>
                            <blockquote>
                                <p>Floors finally feel like a lever we control — pricing power we didn’t have before.</p>
                            </blockquote>
                            <figcaption className="not-prose mt-6 text-md md:mt-8">
                                — Chris Tanaka, <cite className="not-italic">Yield Lead, streaming app</cite>
                            </figcaption>
                        </figure>

                        <h2>Dynamic floors: pricing that keeps up</h2>
                        <p>
                            Markets move. Demand surges around seasonal spend, softens in slow weeks, and shifts as buyers come and go. A static floor that was
                            right in March can be wrong in June in either direction.
                        </p>
                        <p>
                            Dynamic floors adjust to those conditions, keeping pricing competitive without someone manually re-deriving the right number every
                            week. For publishers without a dedicated yield team, this is the difference between flooring as a strategy and flooring as a one-time
                            setup task that quietly goes stale.
                        </p>

                        <h2>A practical way to start</h2>
                        <h3>Advice from our ad ops team for publishers who haven’t revisited floors recently:</h3>
                        <ul>
                            <li>
                                Baseline first. Pull eCPM and fill by geo and format before changing anything. You can’t measure the effect of a floor without
                                knowing where you started.
                            </li>
                            <li>
                                Start where value is concentrated. Floor your highest-value slices first — premium geos, video, large formats. That is where bid
                                shading costs you the most.
                            </li>
                            <li>
                                Move in steps, not leaps. Set a floor, let it run long enough to see fill and eCPM move against each other, then adjust. Floors
                                are a dial, not a switch.
                            </li>
                            <li>
                                Watch the auction respond. The goal isn’t a higher floor — it’s a healthier clearing price. If eCPM rises and fill holds, keep
                                going. If fill drops faster than price rises, step back.
                            </li>
                            <li>Revisit quarterly at minimum. Demand conditions change. Your floors should too.</li>
                        </ul>

                        <div className="not-prose my-10 rounded-2xl bg-secondary px-5 py-6 text-lg text-tertiary md:my-12 md:p-8 [&>p+p]:mt-4.5">
                            <h2 className="mb-4 text-display-xs font-semibold text-primary">Pricing control is the point</h2>
                            <p>
                                The shift to bidding asked publishers to trust the market. Trust is fine — leverage is better. Flooring strategy, alongside
                                traffic shaping and transparent reporting, is part of how publishers regain mastery over an auction environment that was
                                supposed to serve them in the first place.
                            </p>
                            <p>Let the market determine price — but set the terms it has to beat.</p>
                            <p>
                                Your Nimbus Account Manager can walk through your current floor setup and where there’s room to work. Or get started at{" "}
                                <a
                                    href="https://www.nimbus.co/"
                                    className="rounded-xs underline underline-offset-3 outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                                >
                                    nimbus.co
                                </a>
                                .
                            </p>
                        </div>
                    </div>

                    <div className="-mt-px flex flex-col items-start justify-between gap-y-8 border-t border-secondary pt-6 md:flex-row">
                        <div className="flex items-center gap-3 md:gap-4">
                            <Avatar alt="Nimbus Ad Ops" size="lg" className="md:size-14" />
                            <div>
                                <p className="text-md font-semibold text-primary md:text-lg">Nimbus Ad Ops</p>
                                <p className="text-md text-tertiary">Nimbus</p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Button color="secondary" onClick={() => copy("https://www.nimbus.co/news/floors-pricing-power")} size="md" iconLeading={copied ? Check : Copy01}>
                                {copied ? "Copied" : "Copy link"}
                            </Button>
                            <Button color="secondary" size="md" iconLeading={<X className="size-5 text-fg-quaternary" />} />
                            <Button color="secondary" size="md" iconLeading={<Facebook className="size-5 text-fg-quaternary" />} />
                            <Button color="secondary" size="md" iconLeading={<LinkedIn className="size-5 text-fg-quaternary" />} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
