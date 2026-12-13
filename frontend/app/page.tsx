'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Calendar,
  Check,
  Code2,
  Cpu,
  Leaf,
  ListChecks,
  RefreshCw,
  Rocket,
  Search,
  Shield,
  Timer,
  Trophy,
  Users,
} from 'lucide-react';
import { api, ApiError, type Hackathon } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { Button, Input, Skeleton } from '@/components/ui';
import { HackathonCard } from '@/components/hackathon';
import { phaseOf, type Phase } from '@/lib/hackathon';

const topics = [
  'AI agents',
  'LLM apps',
  'Computer vision',
  'Developer tools',
  'Climate tech',
  'Fintech',
  'Robotics',
  'Health',
  'Security',
  'Open source',
  'Education',
  'Games',
];

const steps = [
  {
    title: 'Pick a hackathon',
    text: 'Browse live and upcoming events, read the brief and the schedule, and sign up in a click.',
  },
  {
    title: 'Form your team',
    text: 'Start a team or join one that needs your skills. Everyone sees who is on board and who leads.',
  },
  {
    title: 'Ship and submit',
    text: 'Tick off milestones as you build, then submit your project link before the countdown hits zero.',
  },
];

const features = [
  {
    icon: Users,
    title: 'Team formation',
    text: 'Create or join a team in one click, with clear leaders and members.',
  },
  {
    icon: Timer,
    title: 'Live countdown',
    text: 'A real time clock to the deadline keeps every team focused on shipping.',
  },
  {
    icon: Calendar,
    title: 'Event schedule',
    text: 'Kickoffs, checkpoints and demos in one timeline organizers keep current.',
  },
  {
    icon: ListChecks,
    title: 'Milestone tracking',
    text: 'Organizers publish tasks, teams tick them off, progress stays visible.',
  },
  {
    icon: Rocket,
    title: 'Project gallery',
    text: 'Submit and update until the deadline. Every entry lands in a public gallery.',
  },
  {
    icon: Shield,
    title: 'Secure accounts',
    text: 'Verified email sign in, managed sessions and role based organizer tools.',
  },
];

const tracks = [
  {
    icon: Bot,
    title: 'AI & agents',
    text: 'Copilots, autonomous agents and model powered workflows that solve real problems.',
    span: 'md:col-span-2',
  },
  {
    icon: Code2,
    title: 'Developer tools',
    text: 'Tooling and automation that teams actually adopt.',
    span: '',
  },
  {
    icon: Shield,
    title: 'Security',
    text: 'Defensive tooling, privacy layers and safer systems.',
    span: '',
  },
  {
    icon: Leaf,
    title: 'Climate',
    text: 'Energy, emissions and resource problems with real world impact.',
    span: '',
  },
  {
    icon: Cpu,
    title: 'Hardware & robotics',
    text: 'Prototypes that leave the screen and move things in the physical world.',
    span: '',
  },
];

type Filter = 'All' | Phase;
const filters: { value: Filter; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Live', label: 'Live' },
  { value: 'Register', label: 'Upcoming' },
  { value: 'Finished', label: 'Past' },
];

/** Static mock of an event workspace, shown in the hero. Decorative only. */
function WorkspacePreview() {
  const tasks = [
    { label: 'Kickoff and team formed', done: true },
    { label: 'Prototype working end to end', done: true },
    { label: 'Record the demo video', done: false },
    { label: 'Submit project link', done: false },
  ];
  return (
    <div aria-hidden className="relative w-full">
      <div className="absolute -inset-8 -z-10 rounded-[2rem] bg-primary/15 blur-3xl" />
      <div className="overflow-hidden rounded-xl border bg-card shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[0.6875rem] text-muted-foreground">
            /hackathons/agents-weekend
          </span>
          <span className="inline-flex items-center gap-1.5 rounded bg-primary px-1.5 py-0.5 text-[0.625rem] font-bold text-primary-foreground uppercase">
            <span className="size-1.5 rounded-full bg-primary-foreground" />{' '}
            Live
          </span>
        </div>

        <div className="p-5">
          <p className="font-mono text-[0.6875rem] tracking-widest text-muted-foreground uppercase">
            Ends in
          </p>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {[
              ['01', 'days'],
              ['09', 'hrs'],
              ['42', 'min'],
              ['17', 'sec'],
            ].map(([v, l]) => (
              <div
                key={l}
                className="rounded-md border bg-background py-2.5 text-center"
              >
                <div className="font-heading text-2xl font-bold tabular-nums">
                  {v}
                </div>
                <div className="text-[0.625rem] tracking-wider text-muted-foreground uppercase">
                  {l}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-md border bg-background p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold">Team Nightshift</p>
                <span className="text-[0.625rem] text-muted-foreground">
                  4 / 5
                </span>
              </div>
              <div className="mt-3 flex -space-x-1.5">
                {['AK', 'BR', 'CW', 'DO'].map((i, n) => (
                  <span
                    key={i}
                    className={`grid size-7 place-items-center rounded-md border-2 border-background text-[0.5625rem] font-bold ${
                      [
                        'bg-primary text-primary-foreground',
                        'bg-sky-400 text-black',
                        'bg-orange-400 text-black',
                        'bg-violet-400 text-black',
                      ][n]
                    }`}
                  >
                    {i}
                  </span>
                ))}
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-1/2 rounded-full bg-primary" />
              </div>
              <p className="mt-1.5 text-[0.625rem] text-muted-foreground">
                2 of 4 milestones
              </p>
            </div>
            <div className="rounded-md border bg-background p-4">
              <p className="text-xs font-semibold">Milestones</p>
              <ul className="mt-3 space-y-2">
                {tasks.map((t) => (
                  <li
                    key={t.label}
                    className="flex items-start gap-2 text-[0.6875rem]"
                  >
                    <span
                      className={`mt-px grid size-3.5 shrink-0 place-items-center rounded-sm ${
                        t.done
                          ? 'bg-primary text-primary-foreground'
                          : 'border border-white/20'
                      }`}
                    >
                      {t.done && <Check className="size-2.5" />}
                    </span>
                    <span
                      className={
                        t.done ? 'text-muted-foreground line-through' : ''
                      }
                    >
                      {t.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-primary uppercase">
          <span className="size-1.5 rounded-full bg-primary" />
          {eyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

export default function HomePage() {
  const { user, loading: authLoading } = useAuth();
  const [hackathons, setHackathons] = useState<Hackathon[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    // Wait for the auth context to resolve; re-run on sign in/out so the list retries.
    if (authLoading) return;
    if (!user) return;
    let cancelled = false;
    setError(null);
    api
      .listHackathons()
      .then((items) => {
        if (!cancelled) setHackathons(items);
      })
      .catch((err) => {
        if (cancelled || (err instanceof ApiError && err.status === 401))
          return;
        setError(
          err instanceof Error ? err.message : 'Failed to load hackathons',
        );
      });
    return () => {
      cancelled = true;
    };
  }, [user, authLoading, reloadKey]);

  const teamCount = hackathons?.reduce((n, h) => n + (h._count?.teams ?? 0), 0);
  const liveCount = hackathons?.filter((h) => phaseOf(h) === 'Live').length;
  const upcomingCount = hackathons?.filter(
    (h) => phaseOf(h) === 'Register',
  ).length;

  const visible = useMemo(() => {
    if (!hackathons) return null;
    const q = query.trim().toLowerCase();
    return hackathons
      .filter((h) => filter === 'All' || phaseOf(h) === filter)
      .filter(
        (h) =>
          !q ||
          `${h.title} ${h.description} ${h.location ?? ''}`
            .toLowerCase()
            .includes(q),
      )
      .slice(0, 6);
  }, [hackathons, query, filter]);

  return (
    <div>
      {/* Hero */}
      <section className="dark relative isolate overflow-hidden bg-background text-foreground">
        <div className="bg-dots absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute -top-48 left-1/2 -z-10 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-24 lg:pb-28">
          <div>
            <Link
              href={user ? '/hackathons' : '/sign-up'}
              className="animate-rise group inline-flex items-center gap-2 rounded-full border bg-card py-1 pr-3 pl-1 text-xs font-medium text-foreground/80 transition hover:border-primary/50"
            >
              <span className="rounded-full bg-primary px-2 py-0.5 text-[0.625rem] font-bold text-primary-foreground uppercase">
                {liveCount ? `${liveCount} live` : 'New'}
              </span>
              {liveCount
                ? 'Hackathons are running right now'
                : 'A new season of events is open'}
              <ArrowRight className="size-3 transition group-hover:translate-x-0.5" />
            </Link>

            <h1 className="animate-rise mt-7 text-5xl leading-[0.98] font-bold tracking-tighter [animation-delay:80ms] sm:text-7xl">
              Hack on what&apos;s next.
              <br />
              <span className="text-primary">Ship it by Sunday.</span>
            </h1>
            <p className="animate-rise mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
              Join online and in person hackathons, team up with builders who
              complement you, and turn a weekend idea into something people can
              actually use.
            </p>

            <div className="animate-rise mt-9 flex flex-wrap gap-3 [animation-delay:240ms]">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-md px-6 text-base font-semibold"
              >
                <Link href={user ? '/hackathons' : '/sign-up'}>
                  {user ? 'Browse hackathons' : 'Join a hackathon'}
                  <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-md px-6 text-base font-semibold"
              >
                <Link href="/admin/sign-up">Host an event</Link>
              </Button>
            </div>

            <ul className="animate-rise mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground [animation-delay:320ms]">
              {['Free to join', 'Online and in person', 'Teams or solo'].map(
                (t) => (
                  <li key={t} className="inline-flex items-center gap-2">
                    <Check className="size-4 text-primary" />
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="animate-rise [animation-delay:200ms]">
            <WorkspacePreview />
          </div>
        </div>

        {/* Topic ticker */}
        <div className="relative border-y bg-card/40 py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee flex w-max gap-10 hover:[animation-play-state:paused]">
            {[...topics, ...topics].map((t, i) => (
              <span
                key={i}
                aria-hidden={i >= topics.length}
                className="inline-flex items-center gap-10 font-heading text-lg font-medium whitespace-nowrap text-foreground/70"
              >
                {t}
                <span className="text-primary">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats (only once there is real data to show) */}
      {hackathons && (
        <section className="border-b">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
            {[
              { label: 'Hackathons', value: hackathons?.length },
              { label: 'Live now', value: liveCount },
              { label: 'Opening soon', value: upcomingCount },
              { label: 'Teams building', value: teamCount },
            ].map((s, i) => (
              <div
                key={s.label}
                className={`px-6 py-10 first:pl-0 ${i % 2 ? 'border-l' : ''} ${i === 2 ? 'border-t pl-0 lg:border-t-0 lg:border-l lg:pl-6' : ''} ${i === 3 ? 'border-t lg:border-t-0' : ''}`}
              >
                <dd className="font-heading text-5xl font-bold tracking-tight tabular-nums sm:text-6xl">
                  {s.value ?? 0}
                </dd>
                <dt className="mt-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Events */}
      <section
        id="hackathons"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6"
      >
        <SectionHeader
          eyebrow="Hackathons"
          title="Find your next build weekend"
        >
          <Link
            href="/hackathons"
            className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-primary"
          >
            View all events <ArrowUpRight className="size-4" />
          </Link>
        </SectionHeader>

        {user && (
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter by status"
              className="inline-flex w-fit rounded-md border bg-card p-1"
            >
              {filters.map((f) => (
                <button
                  key={f.value}
                  role="tab"
                  aria-selected={filter === f.value}
                  onClick={() => setFilter(f.value)}
                  className={`rounded px-3.5 py-1.5 text-sm font-medium transition ${
                    filter === f.value
                      ? 'bg-foreground text-background'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="relative sm:w-72">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search hackathons…"
                aria-label="Search hackathons"
                className="h-10 bg-card pl-9"
              />
            </div>
          </div>
        )}

        {!user && !authLoading && (
          <div className="relative isolate mt-10 overflow-hidden rounded-xl border bg-card px-6 py-16 text-center">
            <div className="bg-dots absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
            <Trophy className="mx-auto size-8 text-primary" />
            <p className="mt-4 text-xl font-semibold">
              Sign in to see the event lineup
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
              Events, teams and schedules live behind your free account.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild className="rounded-md font-semibold">
                <Link href="/sign-up">Create free account</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-md">
                <Link href="/sign-in">Sign in</Link>
              </Button>
            </div>
          </div>
        )}

        {error && !hackathons && (
          <div className="mt-10 flex flex-col items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-10 text-center">
            <p className="text-sm text-destructive">{error}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setReloadKey((k) => k + 1)}
            >
              <RefreshCw />
              Try again
            </Button>
          </div>
        )}

        {user && !hackathons && !error && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-80 rounded-xl" />
            ))}
          </div>
        )}

        {visible?.length === 0 && (
          <p className="mt-16 text-center text-muted-foreground">
            {hackathons?.length
              ? 'No hackathons match your filters.'
              : 'No hackathons yet. New events appear here once published.'}
          </p>
        )}

        {visible && visible.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((h) => (
              <HackathonCard key={h.id} h={h} />
            ))}
          </div>
        )}
      </section>

      {/* Tracks */}
      <section className="border-t bg-card/40">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <SectionHeader
            eyebrow="Tracks"
            title="Built for the ideas builders are chasing"
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {tracks.map(({ icon: Icon, title, text, span }) => (
              <div
                key={title}
                className={`group relative isolate overflow-hidden rounded-xl border bg-background p-7 transition duration-300 hover:border-primary/50 ${span}`}
              >
                <div className="absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-primary/0 blur-3xl transition duration-500 group-hover:bg-primary/15" />
                <span className="grid size-11 place-items-center rounded-md border bg-card text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-10 text-2xl font-bold tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 border-t">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <SectionHeader
            eyebrow="How it works"
            title="From sign up to submission in three steps"
          />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-3">
            {steps.map(({ title, text }, i) => (
              <li key={title} className="bg-background p-8">
                <span className="font-heading text-6xl font-bold text-primary tabular-nums">
                  0{i + 1}
                </span>
                <h3 className="mt-8 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 border-t bg-card/40">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              eyebrow="Platform"
              title="Everything an event needs, nothing it doesn't"
            />
            <p className="mt-5 max-w-md text-muted-foreground">
              From the first team invite to the final demo, every step has a
              place, for participants and organizers alike.
            </p>
            <Button asChild variant="outline" className="mt-8 rounded-md">
              <Link href="/features">
                Explore features <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group bg-background p-7 transition hover:bg-card"
              >
                <Icon className="size-5 text-primary" />
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organizers */}
      <section className="border-t">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-24 sm:px-6 md:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-primary uppercase">
              <span className="size-1.5 rounded-full bg-primary" />
              For organizers
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
              Run a hackathon without the spreadsheets.
            </h2>
          </div>
          <div>
            <ul className="space-y-4">
              {[
                'Publish events with a schedule and milestones in minutes',
                'Watch teams form and track their progress live',
                'Collect every submission in one gallery',
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-sm bg-primary text-primary-foreground">
                    <Check className="size-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="mt-8 h-11 rounded-md px-5 font-semibold"
            >
              <Link href="/admin/sign-up">
                Become an organizer <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24 sm:px-6">
        <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#c6f432] px-8 py-16 text-[#0b0b0c] sm:px-14 sm:py-20">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(0,0,0,0.12)_1px,transparent_1px)] [background-size:1.25rem_1.25rem] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="max-w-2xl text-4xl leading-[1.02] font-bold tracking-tighter sm:text-6xl">
                Stop planning. Start building.
              </h2>
              <p className="mt-4 max-w-lg text-lg text-black/70">
                Create your free account, find a team and ship your next project
                this weekend.
              </p>
            </div>
            <Link
              href={user ? '/hackathons' : '/sign-up'}
              className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-md bg-[#0b0b0c] px-6 text-base font-semibold text-white transition hover:bg-black/80 md:self-auto"
            >
              {user ? 'Find a hackathon' : 'Get started free'}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
