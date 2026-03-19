/**
 * Housing Tracker — Mock Data
 *
 * Realistic Canadian mock data for development. In production this
 * would be replaced with API calls to a real backend.
 */

import {
    Municipality,
    Candidate,
    Donor,
    NewsArticle,
    Discussion,
    HousingEvent,
} from "./types";

// ---------------------------------------------------------------------------
// Municipalities
// ---------------------------------------------------------------------------

export const municipalities: Municipality[] = [
    { id: "vancouver", name: "Vancouver", province: "BC" },
    { id: "toronto", name: "Toronto", province: "ON" },
    { id: "calgary", name: "Calgary", province: "AB" },
    { id: "montreal", name: "Montréal", province: "QC" },
    { id: "ottawa", name: "Ottawa", province: "ON" },
];

// ---------------------------------------------------------------------------
// Candidates
// ---------------------------------------------------------------------------

export const candidates: Candidate[] = [
    {
        id: "c1",
        municipalityId: "vancouver",
        name: "Laura Chen",
        party: "Progressive Housing Coalition",
        photo: "/candidates/laura-chen.jpg",
        incumbant: true,
        polling: 42,
        housingPlatform:
            "Expand social housing stock by 15,000 units over four years. Introduce municipal land trusts and strengthen tenant protections through a new Renters' Bill of Rights.",
        policies: [
            "Build 15,000 new social housing units by 2030",
            "Create a municipal community land trust",
            "Enact a Renters' Bill of Rights with rent stabilization",
            "Fast-track permits for non-market housing projects",
            "Implement vacant-home surtax to discourage speculation",
        ],
        conflictsOfInterest: [
            "Board member of Pacific Housing Foundation (2019-2022)",
            "Spouse employed by Greenline Developments Ltd.",
        ],
        votingHistory: [
            { date: "2025-09-14", motion: "Rezone Broadway corridor for mixed-use density", vote: "For" },
            { date: "2025-06-02", motion: "Approve $50M social housing bond", vote: "For" },
            { date: "2025-03-18", motion: "Allow short-term rentals in residential zones", vote: "Against" },
            { date: "2024-11-05", motion: "Increase development cost levies by 12%", vote: "For" },
            { date: "2024-08-22", motion: "Extend heritage protection to Strathcona blocks", vote: "Abstained" },
        ],
        donors: [
            { id: "d1", name: "Pacific Housing Foundation", amount: 12500, sector: "Non-Profit Housing", recipientCandidateId: "c1", recipientCandidateName: "Laura Chen", municipalityId: "vancouver" },
            { id: "d2", name: "BC Teachers' Federation", amount: 7500, sector: "Labour Union", recipientCandidateId: "c1", recipientCandidateName: "Laura Chen", municipalityId: "vancouver" },
            { id: "d3", name: "Sustainable Communities PAC", amount: 5000, sector: "Political Action", recipientCandidateId: "c1", recipientCandidateName: "Laura Chen", municipalityId: "vancouver" },
        ],
    },
    {
        id: "c2",
        municipalityId: "vancouver",
        name: "Marcus Tran",
        party: "Civic Action Alliance",
        photo: "/candidates/marcus-tran.jpg",
        incumbant: false,
        polling: 35,
        housingPlatform:
            "Market-driven approach: cut red tape for developers, accelerate permitting, and use tax incentives to stimulate private-sector construction of affordable units.",
        policies: [
            "Reduce permit approval times from 18 to 6 months",
            "Offer property-tax breaks for purpose-built rental projects",
            "Public-private partnerships for 10,000 units",
            "Eliminate minimum parking requirements near transit",
            "Create a housing affordability dashboard for transparency",
        ],
        conflictsOfInterest: [
            "Former VP of Westcoast Realty Group (2017-2023)",
        ],
        votingHistory: [],
        donors: [
            { id: "d4", name: "Westcoast Realty Group", amount: 25000, sector: "Real Estate", recipientCandidateId: "c2", recipientCandidateName: "Marcus Tran", municipalityId: "vancouver" },
            { id: "d5", name: "BC Chamber of Commerce", amount: 10000, sector: "Business Association", recipientCandidateId: "c2", recipientCandidateName: "Marcus Tran", municipalityId: "vancouver" },
            { id: "d6", name: "Pacific Gateway Developments", amount: 15000, sector: "Real Estate", recipientCandidateId: "c2", recipientCandidateName: "Marcus Tran", municipalityId: "vancouver" },
        ],
    },
    {
        id: "c3",
        municipalityId: "vancouver",
        name: "Priya Sharma",
        party: "Green Housing Initiative",
        photo: "/candidates/priya-sharma.jpg",
        incumbant: false,
        polling: 18,
        housingPlatform:
            "Net-zero housing construction mandate. Retrofit existing social housing for energy efficiency and create an eco-village pilot project on city-owned land.",
        policies: [
            "Mandate net-zero emissions for all new builds by 2028",
            "Retrofit 5,000 social housing units for energy efficiency",
            "Launch an eco-village pilot on city-owned land",
            "Incentivize laneway and secondary suites with green standards",
            "Establish a housing co-op accelerator fund",
        ],
        conflictsOfInterest: [],
        votingHistory: [],
        donors: [
            { id: "d7", name: "David Suzuki Foundation", amount: 5000, sector: "Environmental Non-Profit", recipientCandidateId: "c3", recipientCandidateName: "Priya Sharma", municipalityId: "vancouver" },
            { id: "d8", name: "Clean Energy BC", amount: 3500, sector: "Energy", recipientCandidateId: "c3", recipientCandidateName: "Priya Sharma", municipalityId: "vancouver" },
        ],
    },

    // Toronto candidates
    {
        id: "c4",
        municipalityId: "toronto",
        name: "James Okafor",
        party: "TOwn First",
        photo: "/candidates/james-okafor.jpg",
        incumbant: true,
        polling: 48,
        housingPlatform:
            "Accelerate housing construction through zoning reform and invest in transit-oriented communities across the GTHA. Target 30,000 new affordable units over five years.",
        policies: [
            "As-of-right zoning for mid-rise along arterial roads",
            "30,000 affordable housing starts in five years",
            "Transit-oriented community program with Metrolinx",
            "Renovate and preserve existing affordable units",
            "Crack down on illegal short-term rental operators",
        ],
        conflictsOfInterest: [
            "Former consultant for GTHA Planning Associates",
        ],
        votingHistory: [
            { date: "2025-10-01", motion: "Approve Eglinton corridor upzoning", vote: "For" },
            { date: "2025-07-15", motion: "Fund $100M modular housing program", vote: "For" },
            { date: "2025-04-22", motion: "Limit condo conversion of rental buildings", vote: "For" },
            { date: "2024-12-10", motion: "Reduce parkland dedication for developers", vote: "Against" },
        ],
        donors: [
            { id: "d9", name: "Ontario Building Trades Council", amount: 20000, sector: "Labour Union", recipientCandidateId: "c4", recipientCandidateName: "James Okafor", municipalityId: "toronto" },
            { id: "d10", name: "Toronto Community Foundation", amount: 8000, sector: "Non-Profit", recipientCandidateId: "c4", recipientCandidateName: "James Okafor", municipalityId: "toronto" },
        ],
    },
    {
        id: "c5",
        municipalityId: "toronto",
        name: "Sarah Mitchell",
        party: "Neighbourhood Voices",
        photo: "/candidates/sarah-mitchell.jpg",
        incumbant: false,
        polling: 32,
        housingPlatform:
            "Protect neighbourhood character while gently increasing density. Focus on infill housing and secondary suites rather than large-scale tower developments.",
        policies: [
            "Encourage laneway suites and garden suites city-wide",
            "Preserve low-rise neighbourhoods from tower encroachment",
            "Strengthen heritage conservation districts",
            "Expand rental assistance and tenant legal clinics",
            "Require 25% affordable units in all major developments",
        ],
        conflictsOfInterest: [
            "Active member of the Annex Neighbourhood Association",
        ],
        votingHistory: [],
        donors: [
            { id: "d11", name: "Federation of Rental-housing Providers", amount: 12000, sector: "Real Estate", recipientCandidateId: "c5", recipientCandidateName: "Sarah Mitchell", municipalityId: "toronto" },
        ],
    },

    // Calgary candidates
    {
        id: "c6",
        municipalityId: "calgary",
        name: "Robert Blackwood",
        party: "Calgary Forward",
        photo: "/candidates/robert-blackwood.jpg",
        incumbant: true,
        polling: 51,
        housingPlatform:
            "Leverage Calgary's land advantage to build master-planned affordable communities on the city's edge and revitalise the downtown core with residential conversions.",
        policies: [
            "Convert vacant downtown office towers to residential",
            "Plan 3 new master-planned affordable communities",
            "Streamline annexation approvals for housing land",
            "Offer tax incentives for secondary suite construction",
            "Double the affordable housing reserve fund",
        ],
        conflictsOfInterest: [
            "Owns rental properties in Beltline district",
        ],
        votingHistory: [
            { date: "2025-08-10", motion: "Approve downtown office-to-residential conversion grant", vote: "For" },
            { date: "2025-05-20", motion: "Expand blanket rezoning to R-CG citywide", vote: "For" },
            { date: "2025-01-14", motion: "Increase property tax to fund transit housing corridors", vote: "Against" },
        ],
        donors: [
            { id: "d12", name: "Calgary Real Estate Board", amount: 18000, sector: "Real Estate", recipientCandidateId: "c6", recipientCandidateName: "Robert Blackwood", municipalityId: "calgary" },
            { id: "d13", name: "Alberta Construction Association", amount: 10000, sector: "Construction", recipientCandidateId: "c6", recipientCandidateName: "Robert Blackwood", municipalityId: "calgary" },
        ],
    },

    // Montréal candidate
    {
        id: "c7",
        municipalityId: "montreal",
        name: "Émilie Gagnon",
        party: "Projet Montréal",
        photo: "/candidates/emilie-gagnon.jpg",
        incumbant: true,
        polling: 44,
        housingPlatform:
            "Enforce the 20-20-20 by-law requiring developers to include affordable, social, and family-sized units in every new project. Strengthen tenant protection against renovictions.",
        policies: [
            "Strictly enforce 20-20-20 inclusionary by-law",
            "Create 8,000 new social housing units",
            "Ban renovictions and strengthen lease protections",
            "Invest in cooperative housing models",
            "Build 5,000 family-sized units (3+ bedrooms)",
        ],
        conflictsOfInterest: [],
        votingHistory: [
            { date: "2025-09-30", motion: "Adopt the 20-20-20 inclusionary zoning by-law", vote: "For" },
            { date: "2025-06-18", motion: "Fund $30M anti-renoviction enforcement", vote: "For" },
        ],
        donors: [
            { id: "d14", name: "FRAPRU Québec", amount: 6000, sector: "Housing Advocacy", recipientCandidateId: "c7", recipientCandidateName: "Émilie Gagnon", municipalityId: "montreal" },
        ],
    },

    // Ottawa candidate
    {
        id: "c8",
        municipalityId: "ottawa",
        name: "Daniel Abebe",
        party: "Capital Builders",
        photo: "/candidates/daniel-abebe.jpg",
        incumbant: false,
        polling: 39,
        housingPlatform:
            "Unlock federal lands for housing, partner with NCC to build mixed-income communities along the LRT corridor, and establish a housing accelerator office.",
        policies: [
            "Partner with NCC to unlock 200 hectares of federal land",
            "Build 12,000 mixed-income units along LRT stations",
            "Create a municipal housing accelerator office",
            "Introduce modular housing for rapid construction",
            "Strengthen bilingual tenant services",
        ],
        conflictsOfInterest: [
            "Consulting contract with OC Transpo ended 2024",
        ],
        votingHistory: [],
        donors: [
            { id: "d15", name: "Ottawa-Gatineau Home Builders' Assoc.", amount: 14000, sector: "Construction", recipientCandidateId: "c8", recipientCandidateName: "Daniel Abebe", municipalityId: "ottawa" },
            { id: "d16", name: "PSAC Union Local 70000", amount: 5000, sector: "Labour Union", recipientCandidateId: "c8", recipientCandidateName: "Daniel Abebe", municipalityId: "ottawa" },
        ],
    },
];

// ---------------------------------------------------------------------------
// Aggregated donors list (for the Money in Politics page)
// ---------------------------------------------------------------------------

export const allDonors: Donor[] = candidates.flatMap((c) => c.donors);

// ---------------------------------------------------------------------------
// News Articles
// ---------------------------------------------------------------------------

export const newsArticles: NewsArticle[] = [
    {
        id: "n1",
        municipalityId: "vancouver",
        title: "City Council Approves Broadway Plan Rezoning Phase 2",
        source: "Vancouver Sun",
        date: "2026-03-15",
        summary:
            "Vancouver City Council voted 7-4 to approve the second phase of the Broadway Plan, enabling mid-rise and tower construction along the extended SkyTrain corridor from Arbutus to UBC.",
        url: "#",
    },
    {
        id: "n2",
        municipalityId: "vancouver",
        title: "Rental Vacancy Rate Drops to 0.7% Amid Housing Crunch",
        source: "The Globe and Mail",
        date: "2026-03-10",
        summary:
            "CMHC data shows Vancouver's rental vacancy rate has fallen to a historic low of 0.7%, intensifying calls for faster social housing construction and tenant protections.",
        url: "#",
    },
    {
        id: "n3",
        municipalityId: "toronto",
        title: "Ontario Announces $2B Housing Accelerator Fund for Toronto",
        source: "Toronto Star",
        date: "2026-03-12",
        summary:
            "The provincial government pledged $2 billion towards a housing accelerator fund targeting 30,000 new units in Toronto over the next three years, in partnership with the federal government.",
        url: "#",
    },
    {
        id: "n4",
        municipalityId: "toronto",
        title: "Residents Rally Against Proposed Condo Tower in Leslieville",
        source: "BlogTO",
        date: "2026-03-08",
        summary:
            "Over 500 residents gathered at Queen and Carlaw to protest a proposed 45-storey condo development, citing shadows, traffic, and lack of affordable units in the project.",
        url: "#",
    },
    {
        id: "n5",
        municipalityId: "calgary",
        title: "Downtown Calgary Office-to-Residential Conversion Hits Milestone",
        source: "Calgary Herald",
        date: "2026-03-14",
        summary:
            "The city's innovative office-to-residential conversion program has now approved 12 buildings for transformation, creating an estimated 2,400 new downtown housing units.",
        url: "#",
    },
    {
        id: "n6",
        municipalityId: "montreal",
        title: "Montréal Strengthens Anti-Renoviction By-Law Enforcement",
        source: "La Presse",
        date: "2026-03-11",
        summary:
            "The city announced a dedicated enforcement team of 25 inspectors to crack down on illegal renovictions, following a 40% spike in complaints from tenants in 2025.",
        url: "#",
    },
    {
        id: "n7",
        municipalityId: "ottawa",
        title: "NCC and City of Ottawa Sign Historic Housing Land Transfer Agreement",
        source: "Ottawa Citizen",
        date: "2026-03-13",
        summary:
            "The National Capital Commission agreed to transfer 85 hectares of underused federal land near LRT stations to the city for mixed-income housing development.",
        url: "#",
    },
];

// ---------------------------------------------------------------------------
// Discussions
// ---------------------------------------------------------------------------

export const discussions: Discussion[] = [
    {
        id: "disc1",
        municipalityId: "vancouver",
        topic: "Is the Broadway Plan really going to help affordability?",
        author: "VanRenter2024",
        date: "2026-03-16",
        body: "I've read the full plan and I'm skeptical. Most of the new units will be market rate condos priced at $800/sqft+. Where are the protections for existing renters who will be displaced during construction?",
        replies: 24,
    },
    {
        id: "disc2",
        municipalityId: "vancouver",
        topic: "Candidate Laura Chen — genuine advocate or developer ally?",
        author: "MountPleasantVoter",
        date: "2026-03-14",
        body: "Her voting record is strong on social housing, but her spouse works for Greenline Developments. Can we trust her to regulate the industry she's personally connected to?",
        replies: 37,
    },
    {
        id: "disc3",
        municipalityId: "toronto",
        topic: "The Leslieville tower issue — density vs livability",
        author: "EastEndTO",
        date: "2026-03-09",
        body: "I support more housing but a 45-storey tower in this neighbourhood is absurd. We need gentle density — mid-rise, missing middle housing — not glass skyscrapers that block the sun.",
        replies: 52,
    },
    {
        id: "disc4",
        municipalityId: "calgary",
        topic: "Office conversions downtown — are they actually affordable?",
        author: "CalgaryHousingWatch",
        date: "2026-03-13",
        body: "Great to see the conversions happening, but these units are renting at $1,800+ for a 1BR. That's not affordable for most Calgarians. We need rent-geared-to-income units.",
        replies: 18,
    },
    {
        id: "disc5",
        municipalityId: "montreal",
        topic: "Why the 20-20-20 by-law is a game-changer",
        author: "MTLLogement",
        date: "2026-03-10",
        body: "Requiring 20% affordable, 20% social, and 20% family-sized in every project is exactly what other cities should copy. The developers hate it, which means it's working.",
        replies: 41,
    },
    {
        id: "disc6",
        municipalityId: "ottawa",
        topic: "Federal land for housing — about time!",
        author: "OttawaUrbanist",
        date: "2026-03-14",
        body: "The NCC has been sitting on prime land near LRT stations for decades. This transfer agreement could be transformative if the city actually builds affordable units and not luxury condos.",
        replies: 29,
    },
];

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

export const housingEvents: HousingEvent[] = [
    {
        id: "e1",
        municipalityId: "vancouver",
        name: "Tenants' Rights March — Broadway Corridor",
        type: "Protest",
        date: "2026-04-05",
        location: "City Hall to Commercial-Broadway SkyTrain Station",
        description:
            "Join hundreds of renters demanding stronger tenant protections as the Broadway Plan displaces long-term residents. Speakers include housing advocates and city councillors.",
    },
    {
        id: "e2",
        municipalityId: "vancouver",
        name: "All-Candidates Housing Forum",
        type: "Town Hall",
        date: "2026-04-12",
        location: "Vancouver Public Library — Central Branch",
        description:
            "All declared candidates will present their housing platforms and take questions from the public. Moderated by the Vancouver Tenants Union.",
    },
    {
        id: "e3",
        municipalityId: "toronto",
        name: "Build More Homes Rally",
        type: "Rally",
        date: "2026-04-08",
        location: "Nathan Phillips Square, Toronto",
        description:
            "A city-wide rally calling on all levels of government to cut red tape and accelerate housing construction. Hosted by the Toronto Housing Action Coalition.",
    },
    {
        id: "e4",
        municipalityId: "toronto",
        name: "Leslieville Community Town Hall on Development",
        type: "Town Hall",
        date: "2026-04-15",
        location: "Leslieville Community Centre",
        description:
            "A community-led town hall to discuss the proposed 45-storey development and hear from planning experts, councillors, and residents.",
    },
    {
        id: "e5",
        municipalityId: "calgary",
        name: "Housing Affordability Workshop",
        type: "Workshop",
        date: "2026-04-10",
        location: "Calgary Central Library",
        description:
            "Learn about your rights as a renter, available housing subsidies, and how to engage with city council on housing policy. Free admission.",
    },
    {
        id: "e6",
        municipalityId: "montreal",
        name: "Anti-Renoviction Campaign Launch",
        type: "Campaign",
        date: "2026-04-03",
        location: "Parc La Fontaine, Montréal",
        description:
            "FRAPRU launches its spring campaign against renovictions with community workshops, legal aid information, and a march to City Hall.",
    },
    {
        id: "e7",
        municipalityId: "ottawa",
        name: "LRT Housing Corridor Public Consultation",
        type: "Town Hall",
        date: "2026-04-18",
        location: "Ottawa City Hall — Jean Pigott Place",
        description:
            "The city invites residents to provide input on the proposed mixed-income housing developments planned for LRT station areas. Bilingual sessions.",
    },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Get candidates filtered by municipality */
export function getCandidatesByMunicipality(municipalityId: string): Candidate[] {
    return candidates.filter((c) => c.municipalityId === municipalityId);
}

/** Get a single candidate by ID */
export function getCandidateById(id: string): Candidate | undefined {
    return candidates.find((c) => c.id === id);
}

/** Get news filtered by municipality */
export function getNewsByMunicipality(municipalityId: string): NewsArticle[] {
    return newsArticles.filter((a) => a.municipalityId === municipalityId);
}

/** Get donors filtered by municipality */
export function getDonorsByMunicipality(municipalityId: string): Donor[] {
    return allDonors.filter((d) => d.municipalityId === municipalityId);
}

/** Get discussions filtered by municipality */
export function getDiscussionsByMunicipality(municipalityId: string): Discussion[] {
    return discussions.filter((d) => d.municipalityId === municipalityId);
}

/** Get events filtered by municipality */
export function getEventsByMunicipality(municipalityId: string): HousingEvent[] {
    return housingEvents.filter((e) => e.municipalityId === municipalityId);
}
