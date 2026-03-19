/**
 * Header
 *
 * Top navigation bar with logo, nav links, and municipality selector.
 * Uses "use client" because it reads from MunicipalityProvider context.
 */

"use client";

import Link from "next/link";
import { useState } from "react";
import { municipalities } from "@/lib/data";
import { useMunicipality } from "./MunicipalityProvider";

const navLinks = [
    { href: "/candidates", label: "Candidates" },
    { href: "/news", label: "News" },
    { href: "/money", label: "Money in Politics" },
    { href: "/track-record", label: "Track Records" },
    { href: "/discussions", label: "Discussions" },
    { href: "/events", label: "Events" },
];

export default function Header() {
    const { selected, setSelected } = useMunicipality();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-grey-200 shadow-sm">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-18 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 shrink-0">
                        <div className="h-8 w-8 rounded bg-red-primary flex items-center justify-center">
                            <span className="text-white font-bold text-sm">HT</span>
                        </div>
                        <span className="text-lg font-semibold text-charcoal hidden sm:block">
                            Housing Tracker
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-3 py-2 text-base font-medium text-grey-700 rounded-md hover:bg-red-light hover:text-red-primary transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Municipality Selector + Mobile Toggle */}
                    <div className="flex items-center gap-3">
                        <select
                            id="municipality-selector"
                            value={selected}
                            onChange={(e) => setSelected(e.target.value)}
                            className="rounded-md border border-grey-300 bg-white px-3 py-1.5 text-sm text-charcoal focus:border-red-primary focus:ring-1 focus:ring-red-primary focus:outline-none"
                        >
                            {municipalities.map((m) => (
                                <option key={m.id} value={m.id}>
                                    {m.name}, {m.province}
                                </option>
                            ))}
                        </select>

                        {/* Mobile hamburger */}
                        <button
                            className="lg:hidden p-2 rounded-md text-grey-700 hover:bg-grey-100"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle navigation"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                {mobileOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Nav */}
                {mobileOpen && (
                    <nav className="lg:hidden border-t border-grey-200 py-3 pb-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="block px-3 py-2 text-sm font-medium text-grey-700 rounded-md hover:bg-red-light hover:text-red-primary transition-colors"
                                onClick={() => setMobileOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                )}
            </div>
        </header>
    );
}
