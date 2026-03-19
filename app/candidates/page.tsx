/**
 * Candidates List Page
 *
 * Displays a grid of CandidateCard components filtered by
 * the currently selected municipality.
 */

"use client";

import { useMunicipality } from "@/components/MunicipalityProvider";
import CandidateCard from "@/components/CandidateCard";
import { getCandidatesByMunicipality, municipalities } from "@/lib/data";

export default function CandidatesPage() {
    const { selected } = useMunicipality();
    const candidates = getCandidatesByMunicipality(selected);
    const muni = municipalities.find((m) => m.id === selected);

    return (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-charcoal">
                    Candidates in {muni?.name ?? "Your Municipality"}
                </h1>
                <p className="mt-2 text-base text-grey-500">
                    {candidates.length} candidate{candidates.length !== 1 ? "s" : ""} running
                    in the upcoming municipal election. Click a candidate to view their full profile.
                </p>
            </div>

            {/* Candidate Grid */}
            {candidates.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {candidates.map((c) => (
                        <CandidateCard key={c.id} candidate={c} />
                    ))}
                </div>
            ) : (
                <div className="rounded-lg border border-grey-200 bg-white p-12 text-center">
                    <p className="text-grey-500">
                        No candidates found for {muni?.name}. Try selecting a different municipality.
                    </p>
                </div>
            )}
        </div>
    );
}
