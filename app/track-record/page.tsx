/**
 * Track Records Page
 *
 * Scorecard-style layout showing incumbents' voting history
 * and a simple rating based on their housing-related votes.
 */

"use client";

import Link from "next/link";
import { useMunicipality } from "@/components/MunicipalityProvider";
import { getCandidatesByMunicipality, municipalities } from "@/lib/data";

export default function TrackRecordPage() {
    const { selected } = useMunicipality();
    const candidates = getCandidatesByMunicipality(selected);
    const incumbents = candidates.filter((c) => c.incumbant);
    const muni = municipalities.find((m) => m.id === selected);

    return (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-charcoal">
                    Track Records — {muni?.name}
                </h1>
                <p className="mt-2 text-base text-grey-500">
                    Evaluate incumbent performance with data-driven insights into past housing decisions.
                </p>
            </div>

            {incumbents.length > 0 ? (
                <div className="space-y-6">
                    {incumbents.map((c) => {
                        const forVotes = c.votingHistory.filter((v) => v.vote === "For").length;
                        const againstVotes = c.votingHistory.filter((v) => v.vote === "Against").length;
                        const abstainedVotes = c.votingHistory.filter((v) => v.vote === "Abstained").length;
                        const total = c.votingHistory.length;
                        const proHousingRate = total > 0 ? Math.round((forVotes / total) * 100) : 0;

                        return (
                            <div
                                key={c.id}
                                className="rounded-xl border border-grey-200 bg-white p-6 sm:p-8"
                            >
                                {/* Header Row */}
                                <div className="flex items-start justify-between gap-4 mb-5">
                                    <div className="flex items-center gap-4">
                                        <div className="h-14 w-14 shrink-0 rounded-full bg-red-light flex items-center justify-center">
                                            <span className="text-red-primary font-bold text-lg">
                                                {c.name
                                                    .split(" ")
                                                    .map((n) => n[0])
                                                    .join("")}
                                            </span>
                                        </div>
                                        <div>
                                            <Link
                                                href={`/candidates/${c.id}`}
                                                className="text-lg font-semibold text-charcoal hover:text-red-primary transition-colors"
                                            >
                                                {c.name}
                                            </Link>
                                            <p className="text-sm text-grey-500">{c.party}</p>
                                        </div>
                                    </div>

                                    {/* Rating Badge */}
                                    <div className="text-center">
                                        <div
                                            className={`inline-flex items-center justify-center h-14 w-14 rounded-full text-lg font-bold ${proHousingRate >= 70
                                                ? "bg-green/10 text-green"
                                                : proHousingRate >= 40
                                                    ? "bg-amber/10 text-amber"
                                                    : "bg-red-light text-red-primary"
                                                }`}
                                        >
                                            {proHousingRate}%
                                        </div>
                                        <p className="text-xs text-grey-500 mt-1">Pro-Housing</p>
                                    </div>
                                </div>

                                {/* Vote Summary */}
                                <div className="grid grid-cols-3 gap-3 mb-5">
                                    <div className="rounded-lg bg-green/5 p-3 text-center">
                                        <p className="text-xl font-bold text-green">{forVotes}</p>
                                        <p className="text-xs text-grey-500">Voted For</p>
                                    </div>
                                    <div className="rounded-lg bg-red-light p-3 text-center">
                                        <p className="text-xl font-bold text-red-primary">{againstVotes}</p>
                                        <p className="text-xs text-grey-500">Voted Against</p>
                                    </div>
                                    <div className="rounded-lg bg-grey-100 p-3 text-center">
                                        <p className="text-xl font-bold text-grey-500">{abstainedVotes}</p>
                                        <p className="text-xs text-grey-500">Abstained</p>
                                    </div>
                                </div>

                                {/* Voting History */}
                                {c.votingHistory.length > 0 && (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead>
                                                <tr className="border-b border-grey-200 text-left">
                                                    <th className="py-2 pr-4 font-medium text-grey-500">Date</th>
                                                    <th className="py-2 pr-4 font-medium text-grey-500">Motion</th>
                                                    <th className="py-2 font-medium text-grey-500">Vote</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {c.votingHistory.map((v, i) => (
                                                    <tr key={i} className="border-b border-grey-100">
                                                        <td className="py-2.5 pr-4 text-grey-500 whitespace-nowrap">
                                                            {v.date}
                                                        </td>
                                                        <td className="py-2.5 pr-4 text-grey-700">{v.motion}</td>
                                                        <td className="py-2.5">
                                                            <span
                                                                className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${v.vote === "For"
                                                                    ? "bg-green/10 text-green"
                                                                    : v.vote === "Against"
                                                                        ? "bg-red-light text-red-primary"
                                                                        : "bg-grey-100 text-grey-500"
                                                                    }`}
                                                            >
                                                                {v.vote}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="rounded-lg border border-grey-200 bg-white p-12 text-center">
                    <p className="text-grey-500">
                        No incumbent candidates found for {muni?.name}. Try selecting a different municipality.
                    </p>
                </div>
            )}
        </div>
    );
}
