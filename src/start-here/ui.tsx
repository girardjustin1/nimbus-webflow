import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/**
 * Building blocks for the Start Here pages (the Storybook front door).
 *
 * The same layout language as the Nimbus Design System Storybook's front pages, so
 * the two read as one family: a hero card over an illustration, a short lead, a step
 * strip, cards that open the next page, and one set of calls to action.
 *
 * Everything sits inside `sb-unstyled` so Storybook's docs stylesheet leaves it alone.
 */

/** A Storybook page or story by id: `story("blog-pages-news--floors")`. */
export const story = (id: string) => `./?path=/${id.endsWith("--docs") ? "docs" : "story"}/${id}`;

const isInStorybook = (href: string) => href.startsWith("./?path=") || href.startsWith("#");

/* -------------------------------------------------------------------- Page --- */

export const Page = ({ children }: { children: ReactNode }) => (
    <div className="sb-unstyled mx-auto max-w-260 font-body text-md text-tertiary antialiased">{children}</div>
);

export const Eyebrow = ({ children }: { children: ReactNode }) => (
    <div className="text-sm font-bold tracking-[0.08em] text-[#A94579] uppercase">{children}</div>
);

export const SectionTitle = ({ children, id }: { children: ReactNode; id?: string }) => (
    <h2 id={id} className="mt-14 mb-2 text-display-xs font-bold text-primary">
        {children}
    </h2>
);

export const SectionIntro = ({ children }: { children: ReactNode }) => (
    <div className="mb-6 max-w-180 text-lg text-tertiary [&_code]:rounded-sm [&_code]:bg-secondary [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-md [&_code]:text-secondary [&_p]:m-0">
        {children}
    </div>
);

export const Lead = ({ children }: { children: ReactNode }) => (
    <div className="my-8 max-w-200 border-l-4 border-[#DA6EA3] pl-5 text-xl text-secondary [&_b]:font-bold [&_b]:text-primary [&_p]:m-0">{children}</div>
);

export const Chip = ({ children }: { children: ReactNode }) => (
    <span className="inline-block rounded-full bg-primary px-3 py-1 text-md font-semibold text-secondary ring-1 ring-primary ring-inset">{children}</span>
);

/* --------------------------------------------------------------------- CTA --- */

type CtaKind = "primary" | "secondary" | "link";

const ctaKinds: Record<CtaKind, string> = {
    primary: "bg-[#A94579] px-5 py-2.75 text-white ring-1 ring-[#A94579] ring-inset hover:bg-[#933a68]",
    secondary: "bg-primary px-5 py-2.75 text-primary ring-1 ring-primary ring-inset hover:bg-primary_hover",
    link: "py-1 text-[#A94579] hover:text-[#933a68]",
};

/**
 * The one call to action. Three weights:
 *   primary    the main thing to do in a section (at most one)
 *   secondary  an alternative of equal standing
 *   link       everything else
 * The arrow says where it goes: → stays in Storybook, ↗ opens another site.
 */
export const Cta = ({ href, kind = "link", children }: { href: string; kind?: CtaKind; children: ReactNode }) => {
    const inside = isInStorybook(href);
    return (
        <a
            href={href}
            target={inside ? "_top" : "_blank"}
            rel="noreferrer"
            className={cx(
                "inline-flex items-center gap-1.5 rounded-full text-md leading-tight font-bold whitespace-nowrap no-underline transition duration-100 ease-linear",
                ctaKinds[kind],
            )}
        >
            {children}
            <span aria-hidden="true">{inside ? "→" : "↗"}</span>
        </a>
    );
};

export const CtaRow = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap items-center gap-x-4.5 gap-y-2.5">{children}</div>;

/* -------------------------------------------------------------------- Hero --- */

export const Hero = ({
    eyebrow,
    title,
    lead,
    chips = [],
    art,
    actions,
    caption,
}: {
    eyebrow: string;
    title: string;
    lead: ReactNode;
    chips?: string[];
    art: string;
    actions?: ReactNode;
    caption?: string;
}) => (
    <div className="mt-2 mb-7 overflow-hidden rounded-3xl bg-[#FBF7F7] ring-1 ring-secondary ring-inset">
        <div
            className="bg-cover bg-right px-6 pt-10 pb-9 md:px-9"
            style={{
                backgroundImage: `linear-gradient(90deg, rgba(251,247,247,0.98) 0%, rgba(251,247,247,0.94) 40%, rgba(251,247,247,0) 66%), url(${art})`,
            }}
        >
            <div className="max-w-120">
                <Eyebrow>{eyebrow}</Eyebrow>
                <h1 className="mt-2.5 mb-3.5 text-display-sm font-extrabold text-primary md:text-display-md">{title}</h1>
                <div className="text-lg text-tertiary">{lead}</div>
                {chips.length > 0 && (
                    <div className="mt-4.5 flex flex-wrap gap-2">
                        {chips.map((c) => (
                            <Chip key={c}>{c}</Chip>
                        ))}
                    </div>
                )}
                {actions && <div className="mt-5.5">{actions}</div>}
            </div>
        </div>
        {caption && <div className="border-t border-secondary bg-primary px-6 py-3 text-md text-tertiary md:px-9">{caption}</div>}
    </div>
);

/* ------------------------------------------------------------------ Figure --- */

/**
 * Device mockups. The renders are 4:3 clay scenes with a wide margin around the device,
 * on a backdrop that runs from warm white to a soft teal tint. A tile crops into the
 * scene so the device fills it; `zoom` says how far.
 */
type Shot = { src: string; alt: string; zoom?: number };

const MockupTile = ({ src, alt, zoom = 1, className }: Shot & { className?: string }) => (
    <div className={cx("overflow-hidden rounded-3xl bg-[#F1F8F8] ring-1 ring-secondary ring-inset", className)}>
        <img
            src={src}
            alt={alt}
            loading="lazy"
            className="block size-full object-cover"
            style={zoom === 1 ? undefined : { transform: `scale(${zoom})`, transformOrigin: "49% 51%" }}
        />
    </div>
);

/** One full-width device mockup with a caption underneath. */
export const Figure = ({ src, alt, caption, zoom = 1.22 }: Shot & { caption?: ReactNode }) => (
    <figure className="my-8">
        <MockupTile src={src} alt={alt} zoom={zoom} className="aspect-[16/10]" />
        {caption && <figcaption className="mt-3 text-md text-tertiary">{caption}</figcaption>}
    </figure>
);

/** Two device mockups side by side (stacked on small screens) under one caption. */
export const FigurePair = ({ left, right, caption }: { left: Shot; right: Shot; caption?: ReactNode }) => (
    <figure className="my-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <MockupTile {...left} className="aspect-[4/3]" />
            <MockupTile {...right} className="aspect-[4/3]" />
        </div>
        {caption && <figcaption className="mt-3 text-md text-tertiary">{caption}</figcaption>}
    </figure>
);

/* ------------------------------------------------------------------- Steps --- */

export type Step = { label: string; title: string; body: ReactNode; href?: string; linkText?: string };

/** The story of the work as numbered steps, left to right. */
export const StepStrip = ({ steps }: { steps: Step[] }) => (
    <ol className="my-6 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
        {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col rounded-2xl bg-primary p-6 ring-1 ring-secondary ring-inset">
                <div className="flex items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0a0d12] text-sm font-bold text-white">{i + 1}</span>
                    <span className="text-sm font-bold tracking-[0.08em] text-[#1F7F80] uppercase">{s.label}</span>
                </div>
                <h3 className="mt-4 mb-2 text-xl font-bold text-primary">{s.title}</h3>
                <p className="mb-4 text-md text-tertiary">{s.body}</p>
                {s.href && (
                    <div className="mt-auto">
                        <Cta href={s.href}>{s.linkText ?? "Open"}</Cta>
                    </div>
                )}
            </li>
        ))}
    </ol>
);

/* ------------------------------------------------------------------- Cards --- */

export type ExploreCard = { eyebrow: string; title: string; body: ReactNode; href: string; linkText: string; meta?: string };

/** Where to go next: one card per section, in sidebar order. */
export const ExploreCards = ({ cards, columns = 2 }: { cards: ExploreCard[]; columns?: 2 | 3 }) => (
    <div className={cx("my-6 grid grid-cols-1 gap-4", columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
        {cards.map((c) => (
            <a
                key={c.title}
                href={c.href}
                target={isInStorybook(c.href) ? "_top" : "_blank"}
                rel="noreferrer"
                className="group flex flex-col rounded-2xl bg-primary p-6 no-underline ring-1 ring-secondary transition duration-100 ease-linear ring-inset hover:ring-2 hover:ring-[#37B6B7]"
            >
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold tracking-[0.08em] text-[#1F7F80] uppercase">{c.eyebrow}</span>
                    {c.meta && <span className="text-sm font-semibold text-quaternary">{c.meta}</span>}
                </div>
                <h3 className="mt-3 mb-2 text-xl font-bold text-primary">{c.title}</h3>
                <p className="mb-5 text-md text-tertiary">{c.body}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-md font-bold text-[#A94579] group-hover:text-[#933a68]">
                    {c.linkText}
                    <span aria-hidden="true">{isInStorybook(c.href) ? "→" : "↗"}</span>
                </span>
            </a>
        ))}
    </div>
);

/* ------------------------------------------------------------ Definition list --- */

/** A two-column list: a short name on the left, what it is on the right. */
export const DefList = ({ items }: { items: { term: ReactNode; detail: ReactNode; href?: string }[] }) => (
    <dl className="my-6 overflow-hidden rounded-2xl bg-primary ring-1 ring-secondary ring-inset">
        {items.map((it, i) => (
            <div key={i} className={cx("grid grid-cols-1 gap-x-6 gap-y-1 px-6 py-4 md:grid-cols-[220px_1fr]", i > 0 && "border-t border-secondary")}>
                <dt className="text-md font-bold text-primary">
                    {it.href ? (
                        <a href={it.href} target="_top" className="text-primary no-underline hover:text-[#A94579]">
                            {it.term}
                        </a>
                    ) : (
                        it.term
                    )}
                </dt>
                <dd className="m-0 text-md text-tertiary [&_b]:font-semibold [&_b]:text-secondary [&_code]:rounded-sm [&_code]:bg-secondary [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-sm [&_code]:text-secondary">
                    {it.detail}
                </dd>
            </div>
        ))}
    </dl>
);

/* ------------------------------------------------------------- Sister system --- */

/** The link across to the other Nimbus Storybook. */
export const SisterSystem = ({ name, body, href }: { name: string; body: ReactNode; href: string }) => (
    <div className="my-10 flex flex-col gap-5 rounded-3xl bg-[#0a0d12] p-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-160">
            <div className="text-sm font-bold tracking-[0.08em] text-[#37B6B7] uppercase">Sister system</div>
            <h3 className="mt-2 mb-2 text-display-xs font-bold text-white">{name}</h3>
            <p className="m-0 text-md text-[#a4a7ae]">{body}</p>
        </div>
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-white px-5 py-2.75 text-md font-bold whitespace-nowrap text-[#0a0d12] no-underline transition duration-100 ease-linear hover:bg-[#e9eaeb] md:self-center"
        >
            Open it <span aria-hidden="true">↗</span>
        </a>
    </div>
);
