/**
 * Events Page
 *
 * Activism and housing-related events for the selected municipality.
 */

"use client";

import { useMunicipality } from "@/components/MunicipalityProvider";
import { getEventsByMunicipality, municipalities } from "@/lib/data";

const typeColors: Record<string, string> = {
    Protest: "bg-red-light text-red-primary",
    "Town Hall": "bg-blue/10 text-blue",
    Campaign: "bg-amber/10 text-amber",
    Rally: "bg-red-light text-red-primary",
    Workshop: "bg-green/10 text-green",
};

export default function EventsPage() {
    const { selected } = useMunicipality();
    const events = getEventsByMunicipality(selected);
    const muni = municipalities.find((m) => m.id === selected);

    return (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-charcoal">
                    Activism & Events — {muni?.name}
                </h1>
                <p className="mt-2 text-base text-grey-500">
                    Stay updated on campaigns, protests, town halls, and other housing policy events.
                </p>
            </div>

            {events.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-5">
                    {events.map((e) => (
                        <div
                            key={e.id}
                            className="rounded-lg border border-grey-200 bg-white p-7 hover:border-red-primary transition-colors"
                        >
                            <div className="flex items-start justify-between gap-3 mb-3">
                                <h2 className="text-lg font-semibold text-charcoal">{e.name}</h2>
                                <span
                                    className={`shrink-0 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${typeColors[e.type] ?? "bg-grey-100 text-grey-500"
                                        }`}
                                >
                                    {e.type}
                                </span>
                            </div>

                            <div className="space-y-1.5 text-sm text-grey-500 mb-3">
                                <div className="flex items-center gap-2">
                                    <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <time>{e.date}</time>
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span>{e.location}</span>
                                </div>
                            </div>

                            <p className="text-base text-grey-700 leading-relaxed">
                                {e.description}
                            </p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="rounded-lg border border-grey-200 bg-white p-12 text-center">
                    <p className="text-grey-500">
                        No events found for {muni?.name}. Try selecting a different municipality.
                    </p>
                </div>
            )}
        </div>
    );
}
