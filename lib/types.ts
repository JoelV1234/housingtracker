/**
 * Housing Tracker — Shared TypeScript Types
 *
 * Core interfaces used across the application for candidates,
 * donors, news, discussions, events, and municipalities.
 */

/** A municipality (city / town) the user can select */
export interface Municipality {
    id: string;
    name: string;
    province: string;
}

/** A candidate running in a local election */
export interface Candidate {
    id: string;
    municipalityId: string;
    name: string;
    party: string;
    photo: string;
    incumbant: boolean;
    polling: number; // percentage 0-100
    housingPlatform: string;
    policies: string[];
    conflictsOfInterest: string[];
    votingHistory: VotingRecord[];
    donors: Donor[];
}

/** A single voting record entry for an incumbent */
export interface VotingRecord {
    date: string;
    motion: string;
    vote: "For" | "Against" | "Abstained";
}

/** A donor or lobbying interest */
export interface Donor {
    id: string;
    name: string;
    amount: number;
    sector: string;
    recipientCandidateId: string;
    recipientCandidateName: string;
    municipalityId: string;
}

/** A news article for a municipality */
export interface NewsArticle {
    id: string;
    municipalityId: string;
    title: string;
    source: string;
    date: string;
    summary: string;
    url: string;
}

/** A community discussion thread */
export interface Discussion {
    id: string;
    municipalityId: string;
    topic: string;
    author: string;
    date: string;
    body: string;
    replies: number;
}

/** An activism event */
export interface HousingEvent {
    id: string;
    municipalityId: string;
    name: string;
    type: "Protest" | "Town Hall" | "Campaign" | "Rally" | "Workshop";
    date: string;
    location: string;
    description: string;
}
