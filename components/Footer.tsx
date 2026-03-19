/**
 * Footer
 *
 * Minimal institutional footer with copyright and key links.
 */

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-grey-200 bg-white mt-auto">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded bg-red-primary flex items-center justify-center">
                            <span className="text-white font-bold text-xs">HT</span>
                        </div>
                        <span className="text-sm font-semibold text-charcoal">
                            Housing Tracker
                        </span>
                    </div>

                    <nav className="flex items-center gap-6 text-sm text-grey-500">
                        <Link href="/candidates" className="hover:text-red-primary transition-colors">
                            Candidates
                        </Link>
                        <Link href="/news" className="hover:text-red-primary transition-colors">
                            News
                        </Link>
                        <Link href="/money" className="hover:text-red-primary transition-colors">
                            Money in Politics
                        </Link>
                        <Link href="/discussions" className="hover:text-red-primary transition-colors">
                            Discussions
                        </Link>
                        <Link href="/events" className="hover:text-red-primary transition-colors">
                            Events
                        </Link>
                    </nav>

                    <p className="text-xs text-grey-400">
                        © 2026 Housing Tracker. Open civic data for Canadians.
                    </p>
                </div>
            </div>
        </footer>
    );
}
