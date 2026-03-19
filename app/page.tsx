/**
 * Home Page
 *
 * Dashboard-style landing with hero section, quick stats,
 * and navigation cards to each major section of the platform.
 */

"use client";

import Link from "next/link";
import { useMunicipality } from "@/components/MunicipalityProvider";
import {
  municipalities,
  getCandidatesByMunicipality,
  getNewsByMunicipality,
  getDiscussionsByMunicipality,
  getEventsByMunicipality,
  getDonorsByMunicipality,
} from "@/lib/data";

const sections = [
  {
    href: "/candidates",
    title: "Candidate Profiles",
    description: "See who is running, their housing platforms, polling data, and conflicts of interest.",
    icon: "👤",
  },
  {
    href: "/news",
    title: "Municipal News",
    description: "The latest housing-related news from your municipality.",
    icon: "📰",
  },
  {
    href: "/money",
    title: "Money in Politics",
    description: "Track donors and lobbying interests influencing housing policy.",
    icon: "💰",
  },
  {
    href: "/track-record",
    title: "Track Records",
    description: "Evaluate incumbents based on their voting history and past decisions.",
    icon: "📊",
  },
  {
    href: "/discussions",
    title: "Community Discourse",
    description: "Follow discussions and see what your neighbours are saying.",
    icon: "💬",
  },
  {
    href: "/events",
    title: "Activism & Events",
    description: "Protests, town halls, campaigns, and more in your area.",
    icon: "📢",
  },
];

export default function Home() {
  const { selected } = useMunicipality();
  const muni = municipalities.find((m) => m.id === selected);
  const candidateCount = getCandidatesByMunicipality(selected).length;
  const newsCount = getNewsByMunicipality(selected).length;
  const discussionCount = getDiscussionsByMunicipality(selected).length;
  const eventCount = getEventsByMunicipality(selected).length;
  const donorCount = getDonorsByMunicipality(selected).length;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero */}
      <section className="rounded-xl bg-white border border-grey-200 p-10 sm:p-14 mb-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-red-light px-3 py-1 text-xs font-medium text-red-primary mb-4">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-red-primary" />
            Civic Transparency Platform
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-charcoal leading-tight">
            Track & Shape Housing Policy
            <br />
            <span className="text-red-primary">in {muni?.name ?? "Your Municipality"}</span>
          </h1>
          <p className="mt-4 text-grey-700 text-xl leading-relaxed max-w-xl">
            Empowering Canadians with open data on local election candidates,
            donors, voting records, and community activism — all in one place.
          </p>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-10">
        {[
          { label: "Candidates", value: candidateCount },
          { label: "News Articles", value: newsCount },
          { label: "Donors Tracked", value: donorCount },
          { label: "Discussions", value: discussionCount },
          { label: "Upcoming Events", value: eventCount },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg bg-white border border-grey-200 p-5 text-center"
          >
            <p className="text-3xl font-bold text-red-primary">{stat.value}</p>
            <p className="text-sm text-grey-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Section Cards */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="group rounded-lg border border-grey-200 bg-white p-8 hover:border-red-primary hover:shadow-md transition-all"
          >
            <span className="text-3xl">{s.icon}</span>
            <h2 className="mt-3 text-xl font-semibold text-charcoal group-hover:text-red-primary transition-colors">
              {s.title}
            </h2>
            <p className="mt-2 text-base text-grey-500 leading-relaxed">
              {s.description}
            </p>
            <span className="mt-4 inline-flex items-center text-sm font-medium text-red-primary opacity-0 group-hover:opacity-100 transition-opacity">
              Explore →
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
