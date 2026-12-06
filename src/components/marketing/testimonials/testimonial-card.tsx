import { Avatar } from "@/components/base/avatar/avatar";

export const TestimonialCard = () => {
    return (
        <section className="bg-primary py-16 md:py-24">
            <div className="mx-auto max-w-container px-4 md:px-8">
                <figure className="flex flex-col gap-6 rounded-2xl bg-secondary px-6 py-10 text-center md:gap-8 md:px-8 md:py-12 lg:p-16">
                    <div className="flex flex-col gap-3">
                        <span className="text-sm font-semibold text-brand-secondary">Weatherbug case study</span>
                        <blockquote className="text-display-xs font-medium text-primary sm:text-display-sm md:text-display-md">
                            We would absolutely recommend Nimbus to other publishers. We already have. Nimbus has solid demand, with best-in-class technology.
                        </blockquote>
                    </div>
                    <figcaption className="flex justify-center">
                        <div className="flex flex-col items-center gap-4">
                            <Avatar border alt="Ed Arrandale" size="lg" />
                            <div className="flex flex-col gap-1">
                                <p className="text-md font-semibold text-primary">Ed Arrandale</p>
                                <cite className="text-sm text-tertiary not-italic">VP of Revenue and Operations, Weatherbug</cite>
                            </div>
                        </div>
                    </figcaption>
                </figure>
            </div>
        </section>
    );
};
