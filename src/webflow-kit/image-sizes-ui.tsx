import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/**
 * Building blocks for the Webflow Kit → Image Sizes page: a spec table, the
 * thumbnail safe-zone diagram, and live crop previews.
 *
 * The master thumbnail is 1400 × 792. Every percentage below is worked out from
 * the slots measured on the live blog, so the diagram and the previews stay true
 * to what Webflow actually renders.
 */

export const MASTER = { width: 1400, height: 792 };

/* ------------------------------------------------------------- Spec table --- */

export type SpecRow = { asset: string; size: ReactNode; ratio: string; format: ReactNode; shows: ReactNode };

export const SpecTable = ({ rows }: { rows: SpecRow[] }) => (
    <div className="my-6 overflow-x-auto rounded-2xl bg-primary ring-1 ring-secondary ring-inset">
        <table className="w-full min-w-180 border-collapse text-left text-md">
            <thead>
                <tr className="bg-secondary text-sm font-bold tracking-[0.08em] text-quaternary uppercase">
                    {["Image", "Export at", "Shape", "File", "Where it shows"].map((h) => (
                        <th key={h} scope="col" className="px-6 py-3 font-bold whitespace-nowrap">
                            {h}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rows.map((r) => (
                    <tr key={r.asset} className="border-t border-secondary align-top">
                        <th scope="row" className="px-6 py-4 font-bold whitespace-nowrap text-primary">
                            {r.asset}
                        </th>
                        <td className="px-6 py-4 font-semibold whitespace-nowrap text-secondary">{r.size}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-tertiary">{r.ratio}</td>
                        <td className="px-6 py-4 text-tertiary">{r.format}</td>
                        <td className="px-6 py-4 text-tertiary">{r.shows}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

/* -------------------------------------------------------------- Safe zone --- */

/** Share of the master that the tightest crops keep: the square keeps 792 of 1400 px across, the widest card keeps 520 of 792 px down. */
const SQUARE_KEEPS = MASTER.height / MASTER.width; // 0.566
const WIDE_KEEPS = 520 / MASTER.height; // 0.657

const sideCut = `${((1 - SQUARE_KEEPS) / 2) * 100}%`;
const edgeCut = `${((1 - WIDE_KEEPS) / 2) * 100}%`;

/** The master thumbnail with the parts each crop removes shaded, and the area every crop keeps outlined. */
export const SafeZone = ({ src, alt }: { src: string; alt: string }) => (
    <figure className="my-6">
        <div className="relative overflow-hidden rounded-2xl ring-1 ring-secondary ring-inset" style={{ aspectRatio: `${MASTER.width} / ${MASTER.height}` }}>
            <img src={src} alt={alt} className="absolute inset-0 size-full object-cover" />
            {/* Cut by the square featured card */}
            <div className="absolute inset-y-0 left-0 bg-[#0a0d12]/45" style={{ width: sideCut }} />
            <div className="absolute inset-y-0 right-0 bg-[#0a0d12]/45" style={{ width: sideCut }} />
            {/* Cut by the widest card */}
            <div className="absolute top-0 bg-[#0a0d12]/45" style={{ height: edgeCut, left: sideCut, right: sideCut }} />
            <div className="absolute bottom-0 bg-[#0a0d12]/45" style={{ height: edgeCut, left: sideCut, right: sideCut }} />
            {/* Kept by every crop */}
            <div className="absolute rounded-lg border-2 border-dashed border-[#DA6EA3]" style={{ top: edgeCut, bottom: edgeCut, left: sideCut, right: sideCut }}>
                <span className="absolute top-2 left-2 rounded-full bg-[#A94579] px-2.5 py-1 text-sm font-bold text-white">Safe zone · 792 × 520</span>
            </div>
            <span className="absolute top-2 left-2 rounded-full bg-[#0a0d12]/80 px-2.5 py-1 text-sm font-semibold text-white">Master · 1400 × 792</span>
        </div>
        <figcaption className="mt-3 text-md text-tertiary">
            The shaded sides are cut on the square featured card. The shaded top and bottom are cut on the wide cards under an article. The outlined
            middle shows in every placement.
        </figcaption>
    </figure>
);

/* ------------------------------------------------------------ Crop preview --- */

export type Crop = { name: string; size: string; width: number; height: number; note: string };

/** One image shown in each slot's real proportions, cropped the way the site crops it (centered, cover). */
export const CropPreviews = ({ src, alt, crops }: { src: string; alt: string; crops: Crop[] }) => (
    <div className="my-6 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        {crops.map((c) => (
            <figure key={c.name} className="m-0 rounded-2xl bg-primary p-4 ring-1 ring-secondary ring-inset">
                <div className={cx("mx-auto overflow-hidden rounded-2xl", c.width === c.height && "max-w-70")} style={{ aspectRatio: `${c.width} / ${c.height}` }}>
                    <img src={src} alt={alt} loading="lazy" className="size-full object-cover" />
                </div>
                <figcaption className="mt-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="text-md font-bold text-primary">{c.name}</span>
                        <span className="text-sm font-semibold text-quaternary">{c.size}</span>
                    </div>
                    <p className="mt-1 mb-0 text-md text-tertiary">{c.note}</p>
                </figcaption>
            </figure>
        ))}
    </div>
);

/* ------------------------------------------------------------ Social card --- */

/** The social share image, shown at its own proportions. */
export const SocialCard = ({ src, alt, caption }: { src: string; alt: string; caption: ReactNode }) => (
    <figure className="my-6 max-w-150">
        <div className="overflow-hidden rounded-2xl ring-1 ring-secondary ring-inset" style={{ aspectRatio: "1200 / 630" }}>
            <img src={src} alt={alt} className="size-full object-cover" />
        </div>
        <figcaption className="mt-3 text-md text-tertiary">{caption}</figcaption>
    </figure>
);
