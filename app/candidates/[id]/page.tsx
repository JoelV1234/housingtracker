/**
 * Candidate Detail Page
 *
 * Full profile for a single candidate: housing platform, policies,
 * conflicts of interest, voting history, and donor table.
 */

import Link from "next/link";
import { candidates } from "@/lib/data";
import { notFound } from "next/navigation";

interface CandidateDetailProps {
    params: Promise<{ id: string }>;
}

export default async function CandidateDetailPage({ params }: CandidateDetailProps) {
    const { id } = await params;
    const candidate = candidates.find((c) => c.id === id);

    if (!candidate) {
        notFound();
    }

    const c = candidate;

    return (
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
            {/* Back link */}
            <Link
                href="/candidates"
                className="inline-flex items-center text-base text-grey-500 hover:text-red-primary transition-colors mb-6"
            >
                ← Back to Candidates
            </Link>

            {/* Hero Card */}
            <div className="rounded-xl bg-white border border-grey-200 p-6 sm:p-8 mb-6">
                <div className="flex items-start gap-5">
                    <div className="h-24 w-24 shrink-0 rounded-full bg-red-light flex items-center justify-center">
                        <span className="text-red-primary font-bold text-3xl">
                            {c.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                        </span>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 flex-wrap">
                            <h1 className="text-3xl font-bold text-charcoal">{c.name}</h1>
                            {c.incumbant && (
                                <span className="inline-flex items-center rounded-full bg-green/10 px-2.5 py-1 text-xs font-medium text-green">
                                    Incumbent
                                </span>
                            )}
                        </div>
                        <p className="text-grey-500 mt-1">{c.party}</p>
                        <div className="mt-3 flex items-center gap-2">
                            <span className="text-sm text-grey-500">Polling:</span>
                            <div className="h-2.5 w-32 rounded-full bg-grey-100 overflow-hidden">
                                <div
                                    className="h-full rounded-full bg-red-primary"
                                    style={{ width: `${c.polling}%` }}
                                />
                            </div>
                            <span className="text-sm font-semibold text-charcoal">{c.polling}%</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Housing Platform */}
            <section className="rounded-xl bg-white border border-grey-200 p-6 sm:p-8 mb-6">
                <h2 className="text-xl font-semibold text-charcoal mb-3">Housing Platform</h2>
                <p className="text-lg text-grey-700 leading-relaxed">{c.housingPlatform}</p>
            </section>

            {/* Policies */}
            <section className="rounded-xl bg-white border border-grey-200 p-6 sm:p-8 mb-6">
                <h2 className="text-xl font-semibold text-charcoal mb-3">
                    Policies ({c.policies.length})
                </h2>
                <ul className="space-y-2">
                    {c.policies.map((policy, i) => (
                        <li key={i} className="flex items-start gap-2 text-base text-grey-700">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-primary" />
                            {policy}
                        </li>
                    ))}
                </ul>
            </section>

            {/* Conflicts of Interest */}
            <section className="rounded-xl bg-white border border-grey-200 p-6 sm:p-8 mb-6">
                <h2 className="text-xl font-semibold text-charcoal mb-3">Conflicts of Interest</h2>
                {c.conflictsOfInterest.length > 0 ? (
                    <ul className="space-y-2">
                        {c.conflictsOfInterest.map((conflict, i) => (
                            <li key={i} className="flex items-start gap-2 text-base text-grey-700">
                                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                                {conflict}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-grey-500">No known conflicts of interest.</p>
                )}
            </section>

            {/* Voting History */}
            <section className="rounded-xl bg-white border border-grey-200 p-6 sm:p-8 mb-6">
                <h2 className="text-xl font-semibold text-charcoal mb-3">Voting History</h2>
                {c.votingHistory.length > 0 ? (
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
                                        <td className="py-2.5 pr-4 text-grey-500 whitespace-nowrap">{v.date}</td>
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
                ) : (
                    <p className="text-sm text-grey-500">
                        No voting history available — this candidate is not an incumbent.
                    </p>
                )}
            </section>

            {/* Donors */}
            <section className="rounded-xl bg-white border border-grey-200 p-6 sm:p-8">
                <h2 className="text-xl font-semibold text-charcoal mb-3">
                    Campaign Donors ({c.donors.length})
                </h2>
                {c.donors.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-grey-200 text-left">
                                    <th className="py-2 pr-4 font-medium text-grey-500">Donor</th>
                                    <th className="py-2 pr-4 font-medium text-grey-500">Sector</th>
                                    <th className="py-2 font-medium text-grey-500 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {c.donors.map((d) => (
                                    <tr key={d.id} className="border-b border-grey-100">
                                        <td className="py-2.5 pr-4 text-grey-700 font-medium">{d.name}</td>
                                        <td className="py-2.5 pr-4 text-grey-500">{d.sector}</td>
                                        <td className="py-2.5 text-right text-charcoal font-medium">
                                            ${d.amount.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr className="border-t border-grey-200">
                                    <td colSpan={2} className="py-2.5 font-semibold text-charcoal">
                                        Total
                                    </td>
                                    <td className="py-2.5 text-right font-semibold text-red-primary">
                                        ${c.donors.reduce((sum, d) => sum + d.amount, 0).toLocaleString()}
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                ) : (
                    <p className="text-sm text-grey-500">No donor information available.</p>
                )}
            </section>
        </div>
    );
}
