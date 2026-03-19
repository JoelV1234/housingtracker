/**
 * News Page
 *
 * Displays housing-related news articles for the selected municipality.
 */

"use client";

import { useMunicipality } from "@/components/MunicipalityProvider";
import { getNewsByMunicipality, municipalities } from "@/lib/data";

export default function NewsPage() {
    const { selected } = useMunicipality();
    const articles = getNewsByMunicipality(selected);
    const muni = municipalities.find((m) => m.id === selected);

    return (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-charcoal">
                    Housing News — {muni?.name}
                </h1>
                <p className="mt-2 text-base text-grey-500">
                    The latest housing policy news and developments in your municipality.
                </p>
            </div>

            {articles.length > 0 ? (
                <div className="space-y-4">
                    {articles.map((article) => (
                        <article
                            key={article.id}
                            className="rounded-lg border border-grey-200 bg-white p-7 hover:border-red-primary transition-colors"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <h2 className="text-xl font-semibold text-charcoal">
                                        {article.title}
                                    </h2>
                                    <div className="mt-1 flex items-center gap-3 text-base text-grey-500">
                                        <span className="font-medium text-red-primary">{article.source}</span>
                                        <span>•</span>
                                        <time>{article.date}</time>
                                    </div>
                                    <p className="mt-3 text-base text-grey-700 leading-relaxed">
                                        {article.summary}
                                    </p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="rounded-lg border border-grey-200 bg-white p-12 text-center">
                    <p className="text-grey-500">
                        No news articles found for {muni?.name}. Try selecting a different municipality.
                    </p>
                </div>
            )}
        </div>
    );
}
