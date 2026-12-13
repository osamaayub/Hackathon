import Link from 'next/link';
import { ArrowUpRight, Calendar, Globe, MapPin, Users } from 'lucide-react';
import type { Hackathon } from '@/lib/api';
import { dateRange, phaseOf, type Phase } from '@/lib/hackathon';
import { EventBanner } from './EventBanner';

export function PhasePill({ phase }: { phase: Phase }) {
  if (phase === 'Live') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#c6f432] px-2.5 py-1 text-[0.6875rem] font-bold tracking-wider text-[#0b0b0c] uppercase">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#0b0b0c] opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex size-1.5 rounded-full bg-[#0b0b0c]" />
        </span>
        Live
      </span>
    );
  }
  if (phase === 'Register') {
    return (
      <span className="rounded-md bg-white px-2.5 py-1 text-[0.6875rem] font-bold tracking-wider text-[#0b0b0c] uppercase">Open</span>
    );
  }
  return (
    <span className="rounded-md bg-black/60 px-2.5 py-1 text-[0.6875rem] font-bold tracking-wider text-white/70 uppercase backdrop-blur">Ended</span>
  );
}

/** Event card used on the home page and the hackathons listing. */
export function HackathonCard({ h }: { h: Hackathon }) {
  const phase = phaseOf(h);
  const teams = h._count?.teams ?? 0;
  return (
    <Link
      href={`/hackathons/${h.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <div className="relative">
        <EventBanner title={h.title} />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between">
          <PhasePill phase={phase} />
          <span className="inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1 text-[0.6875rem] font-semibold text-white backdrop-blur">
            {h.location ? <MapPin className="size-3" /> : <Globe className="size-3" />}
            {h.location ? 'In person' : 'Online'}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{h.description}</p>
        {h.location && (
          <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="size-3.5" />
            {h.location}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between border-t pt-4 text-xs">
          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Calendar className="size-3.5" />
              {dateRange(h.startDate, h.endDate)}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Users className="size-3.5" />
              {teams} {teams === 1 ? 'team' : 'teams'}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-semibold text-foreground transition group-hover:text-primary">
            {phase === 'Finished' ? 'View' : 'Join'}
            <ArrowUpRight className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
