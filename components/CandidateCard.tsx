/**
 * CandidateCard
 *
 * Summary card for a candidate. Displays name, party, polling,
 * incumbency badge, and a short platform excerpt. Links to the
 * full candidate detail page.
 */

import Link from "next/link";
import { Candidate } from "@/lib/types";

interface CandidateCardProps {
    candidate: Candidate;
}

export default function CandidateCard({ candidate }: CandidateCardProps) {
    const c = candidate;

    return (
        <Link
            href={`/candidates/${c.id}`}
            id={`candidate-card-${c.id}`}
            className="group block rounded-lg border border-grey-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-red-primary transition-all"
        >
            {/* Top row — Avatar placeholder + name */}
            <div className="flex items-start gap-4">
                {/* Coloured initial circle (replaces photo for now) */}
                <div className="h-16 w-16 shrink-0 rounded-full bg-red-light flex items-center justify-center">
                    <span className="text-red-primary font-bold text-xl">
                        {c.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                    </span>
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg font-semibold text-charcoal group-hover:text-red-primary transition-colors">
                            {c.name}
                        </h3>
                        {c.incumbant && (
                            <span className="inline-flex items-center rounded-full bg-green/10 px-2 py-0.5 text-xs font-medium text-green">
                                Incumbent
                            </span>
                        )}
                    </div>
                    <p className="text-sm text-grey-500 mt-0.5">{c.party}</p>
                </div>
            </div>

            {/* Polling bar */}
            <div className="mt-4">
                <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-grey-500">Current Polling</span>
                    <span className="font-semibold text-charcoal">{c.polling}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-grey-100 overflow-hidden">
                    <div
                        className="h-full rounded-full bg-red-primary transition-all"
                        style={{ width: `${c.polling}%` }}
                    />
                </div>
            </div>

            {/* Platform excerpt */}
            <p className="mt-3 text-base text-grey-700 line-clamp-2">
                {c.housingPlatform}
            </p>

            {/* Bottom stats */}
            <div className="mt-4 flex items-center gap-4 text-sm text-grey-500">
                <span>{c.policies.length} policies</span>
                <span>{c.donors.length} donors</span>
                {c.conflictsOfInterest.length > 0 && (
                    <span className="text-amber font-medium">
                        {c.conflictsOfInterest.length} conflict{c.conflictsOfInterest.length > 1 ? "s" : ""}
                    </span>
                )}
            </div>
        </Link>
    );
}
