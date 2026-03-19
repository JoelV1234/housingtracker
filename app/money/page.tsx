/**
 * Money in Politics Page
 *
 * Table of donors and lobbying interests for the selected municipality,
 * showing who is funding which candidates and from what sector.
 */

"use client";

import { useMunicipality } from "@/components/MunicipalityProvider";
import { getDonorsByMunicipality, municipalities } from "@/lib/data";

export default function MoneyPage() {
    const { selected } = useMunicipality();
    const donors = getDonorsByMunicipality(selected);
    const muni = municipalities.find((m) => m.id === selected);

    const totalAmount = donors.reduce((sum, d) => sum + d.amount, 0);

    return (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-charcoal">
                    Money in Politics — {muni?.name}
                </h1>
                <p className="mt-2 text-base text-grey-500">
                    Track donors and lobbying interests influencing housing policy in your municipality.
                </p>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                <div className="rounded-lg border border-grey-200 bg-white p-4 text-center">
                    <p className="text-3xl font-bold text-red-primary">{donors.length}</p>
                    <p className="text-sm text-grey-500 mt-1">Total Donors</p>
                </div>
                <div className="rounded-lg border border-grey-200 bg-white p-4 text-center">
                    <p className="text-3xl font-bold text-red-primary">
                        ${totalAmount.toLocaleString()}
                    </p>
                    <p className="text-sm text-grey-500 mt-1">Total Donations</p>
                </div>
                <div className="rounded-lg border border-grey-200 bg-white p-4 text-center">
                    <p className="text-3xl font-bold text-red-primary">
                        {new Set(donors.map((d) => d.sector)).size}
                    </p>
                    <p className="text-sm text-grey-500 mt-1">Sectors</p>
                </div>
            </div>

            {/* Donor Table */}
            {donors.length > 0 ? (
                <div className="rounded-lg border border-grey-200 bg-white overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-grey-100 border-b border-grey-200 text-left">
                                    <th className="py-3 px-4 font-medium text-grey-500">Donor</th>
                                    <th className="py-3 px-4 font-medium text-grey-500">Sector</th>
                                    <th className="py-3 px-4 font-medium text-grey-500">Recipient</th>
                                    <th className="py-3 px-4 font-medium text-grey-500 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {donors
                                    .sort((a, b) => b.amount - a.amount)
                                    .map((d) => (
                                        <tr key={d.id} className="border-b border-grey-100 hover:bg-cream transition-colors">
                                            <td className="py-3 px-4 text-charcoal font-medium">{d.name}</td>
                                            <td className="py-3 px-4 text-grey-500">
                                                <span className="inline-flex items-center rounded-full bg-grey-100 px-2 py-0.5 text-xs font-medium text-grey-700">
                                                    {d.sector}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-grey-700">{d.recipientCandidateName}</td>
                                            <td className="py-3 px-4 text-right font-semibold text-charcoal">
                                                ${d.amount.toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="rounded-lg border border-grey-200 bg-white p-12 text-center">
                    <p className="text-grey-500">
                        No donor data found for {muni?.name}. Try selecting a different municipality.
                    </p>
                </div>
            )}
        </div>
    );
}
