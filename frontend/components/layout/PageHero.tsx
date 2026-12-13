import type { ReactNode } from 'react';

/** Dark hero band used at the top of the secondary pages. */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="dark relative isolate overflow-hidden border-b bg-background text-foreground">
      <div className="bg-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      <div className="absolute -top-40 right-0 -z-10 size-[32rem] rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="animate-rise inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-primary uppercase">
          <span className="size-1.5 rounded-full bg-primary" />
          {eyebrow}
        </p>
        <h1 className="animate-rise mt-4 max-w-4xl text-4xl leading-[1.05] font-bold tracking-tight [animation-delay:80ms] sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {description && (
          <p className="animate-rise mt-6 max-w-2xl text-lg text-muted-foreground [animation-delay:160ms]">{description}</p>
        )}
        {children && <div className="animate-rise mt-8 [animation-delay:240ms]">{children}</div>}
      </div>
    </section>
  );
}
