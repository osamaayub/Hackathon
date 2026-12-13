import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Logo } from './Logo';

const columns = [
  {
    title: 'Platform',
    links: [
      { href: '/hackathons', label: 'Hackathons' },
      { href: '/projects', label: 'Projects' },
      { href: '/leaderboard', label: 'Leaderboard' },
      { href: '/features', label: 'Features' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { href: '/resources', label: 'Guides' },
      { href: '/faq', label: 'FAQ' },
      { href: '/#how-it-works', label: 'How it works' },
      { href: '/about', label: 'About' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { href: '/sponsors', label: 'Sponsors' },
      { href: '/contact', label: 'Contact' },
      { href: '/sign-in', label: 'Sign in' },
      { href: '/admin/sign-in', label: 'Organizer sign in' },
      { href: '/admin/sign-up', label: 'Organizer sign up' },
      { href: '/sign-up', label: 'Create account' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="dark relative isolate overflow-hidden border-t bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 border-b py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Your next build starts this weekend.</h2>
            <p className="mt-2 text-muted-foreground">New events drop every month. Pick one, find a team, ship.</p>
          </div>
          <Link
            href="/hackathons"
            className="inline-flex h-11 items-center gap-2 self-start rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 md:self-auto"
          >
            Browse hackathons <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-10 py-14 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A home for builders. Join an event, form a team, hit your milestones and ship something you are proud of.
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">{col.title}</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-foreground/80 transition hover:text-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <p
        aria-hidden
        className="font-heading pointer-events-none -mb-[0.22em] text-center text-[19vw] leading-none font-bold tracking-tighter text-foreground/[0.04] select-none"
      >
        hackathon.
      </p>

      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <span>&copy; Hackathon. All rights reserved.</span>
          <span className="font-mono">build &gt; ship &gt; repeat</span>
        </div>
      </div>
    </footer>
  );
}
