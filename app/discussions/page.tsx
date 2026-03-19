/**
 * Discussions Page
 *
 * Community discourse threads filtered by the selected municipality.
 */

"use client";

import { useMunicipality } from "@/components/MunicipalityProvider";
import { getDiscussionsByMunicipality, municipalities } from "@/lib/data";

export default function DiscussionsPage() {
    const { selected } = useMunicipality();
    const discussions = getDiscussionsByMunicipality(selected);
    const muni = municipalities.find((m) => m.id === selected);

    return (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-charcoal">
                    Community Discourse — {muni?.name}
                </h1>
                <p className="mt-2 text-base text-grey-500">
                    Follow discussions and see what your neighbours are saying about housing developments.
                </p>
            </div>

            {discussions.length > 0 ? (
                <div className="space-y-4">
                    {discussions.map((d) => (
                        <div
                            key={d.id}
                            className="rounded-lg border border-grey-200 bg-white p-7 hover:border-red-primary transition-colors"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <h2 className="text-lg font-semibold text-charcoal">
                                        {d.topic}
                                    </h2>
                                    <div className="mt-1 flex items-center gap-3 text-base text-grey-500">
                                        <span className="font-medium text-grey-700">{d.author}</span>
                                        <span>•</span>
                                        <time>{d.date}</time>
                                    </div>
                                    <p className="mt-3 text-base text-grey-700 leading-relaxed">
                                        {d.body}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex items-center gap-2 text-sm text-grey-500">
                                <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                    />
                                </svg>
                                <span>
                                    {d.replies} {d.replies === 1 ? "reply" : "replies"}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="rounded-lg border border-grey-200 bg-white p-12 text-center">
                    <p className="text-grey-500">
                        No discussions found for {muni?.name}. Try selecting a different municipality.
                    </p>
                </div>
            )}
        </div>
    );
}
