'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { Button, Avatar, AvatarFallback, Skeleton } from '@/components/ui';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

function initials(name: string | null, email: string) {
  const source = name?.trim() || email;
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return source.slice(0, 2).toUpperCase();
}

const links = [
  { href: '/hackathons', label: 'Hackathons' },
  { href: '/projects', label: 'Projects' },
  { href: '/leaderboard', label: 'Leaderboard' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About' },
];

export function NavBar() {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => setMobileOpen(false), [pathname]);

  const onProfile = pathname === '/profile';

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled ? 'bg-background/85 backdrop-blur-xl supports-backdrop-filter:bg-background/70' : 'border-transparent bg-background'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" aria-label="Hackathon home">
            <Logo />
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3 py-2 text-sm font-medium transition hover:text-foreground ${
                    active
                      ? 'text-foreground after:absolute after:inset-x-3 after:-bottom-[0.8125rem] after:h-0.5 after:rounded-full after:bg-primary'
                      : 'text-muted-foreground'
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {loading ? (
            <Skeleton className="h-9 w-28 rounded-md" />
          ) : user ? (
            <Link
              href="/profile"
              aria-label="Open your profile"
              aria-current={onProfile ? 'page' : undefined}
              className={`flex items-center gap-2 rounded-md border py-1 pr-3 pl-1 transition hover:bg-muted ${
                onProfile ? 'border-primary/50 bg-primary/10' : 'bg-card'
              }`}
            >
              <Avatar className="size-7 rounded-md after:rounded-md">
                <AvatarFallback className="rounded-md bg-primary text-[0.6875rem] font-bold text-primary-foreground">
                  {initials(user.name, user.email)}
                </AvatarFallback>
              </Avatar>
              <span className="hidden max-w-28 truncate text-sm font-medium sm:block">{user.name || 'Profile'}</span>
            </Link>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild className="hidden h-9 px-3 sm:inline-flex">
                <Link href="/sign-in">Sign in</Link>
              </Button>
              <Button size="sm" asChild className="h-9 px-4 font-semibold">
                <Link href="/sign-up">Join for free</Link>
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t bg-background px-4 py-2 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="block border-b px-2 py-3.5 text-base font-medium last:border-0">
              {l.label}
            </Link>
          ))}
          {user ? (
            <Link href="/profile" onClick={() => setMobileOpen(false)} className="block px-2 py-3.5 text-base font-medium">
              Profile
            </Link>
          ) : (
            <Link href="/sign-in" onClick={() => setMobileOpen(false)} className="block px-2 py-3.5 text-base font-medium">
              Sign in
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
