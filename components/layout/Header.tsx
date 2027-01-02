"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { Button } from "@/components/ui/Button";
import { brand, contact, primaryNav, servicePages } from "@/content/site";

function Chevron() {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true">
      <path d="M0 1h16M0 6h16M0 11h16" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Header (build prompt §2): logo | About Us | Team | Services (dropdown:
 * SMEs, Institutional, Capital) | Editorials | Contact Us | Book a
 * consultation. Careers is footer-only until the owner confirms.
 * Sticky, always visible; compacts past 100px on desktop.
 *
 * Navigation state management (fix, 2 Jan 2027): the Header is rendered by
 * the root layout, so it NEVER unmounts between routes. Both overlays — the
 * full-screen mobile sheet (Radix Dialog) and the desktop Services panel
 * (Radix NavigationMenu) — are therefore kept in React state and
 * synchronised to the route:
 *
 *  1. Route sync via render-phase adjustment: when `usePathname()` changes,
 *     BOTH overlays close in the SAME commit as the destination page (see
 *     the prevPathname block below). One mechanism covers Link clicks,
 *     browser back/forward, and rapid or interrupted navigation; closing
 *     the Dialog releases Radix's body scroll-lock so the destination
 *     page scrolls normally.
 *  2. An `onClick` close on every link covers the same-route case, where
 *     the pathname never changes and route sync would not fire.
 *  3. The desktop NavigationMenu is fully controlled (`value`/`onValueChange`)
 *     so its open state can be reset by the same sync; mega links are real
 *     `NavigationMenu.Item`s so Radix also closes on selection.
 *
 * The overlays are never hidden with CSS or z-index tricks — they are
 * unmounted from state, so focus management and the scroll lock are
 * released by Radix itself. The menu button is a `Dialog.Trigger`, so
 * Radix owns aria-haspopup/aria-expanded and restores focus to the
 * button whenever the sheet closes (Escape, Close, or route change).
 */
export function Header() {
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navPanel, setNavPanel] = useState("");

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Route sync — the underlying fix for the overlay-persistence bug.
  // React's documented render-phase adjustment (previous value stored in
  // state, updated conditionally): when the pathname changes, BOTH overlays
  // close in the SAME commit as the destination page — never a frame with
  // the old menu floating over the new route. Works identically for Link
  // clicks, browser back/forward and rapid/interrupted navigation, and
  // closing the Dialog releases Radix's body scroll-lock so the
  // destination page scrolls normally. (A useEffect would run one frame
  // late and is linted against by react-hooks/set-state-in-effect.)
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
    setNavPanel("");
  }

  // Immediate close on select: fires even when the destination equals the
  // current route (pathname would not change, so the effect would not run).
  const closeMenu = () => setMenuOpen(false);
  const closePanel = () => setNavPanel("");

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const servicesActive = servicePages.some((s) => pathname.startsWith(`/${s.slug}/`));

  // Desktop order: About Us, Team, Services, Editorials, Contact Us
  const [about, team, editorials, contactLink] = primaryNav;

  const renderLink = (item: { href: string; label: string }) => (
    <NavigationMenu.Item key={item.href} asChild>
      <Link
        className="nav-link"
        href={item.href}
        aria-current={isCurrent(item.href) ? "page" : undefined}
        onClick={closePanel}
      >
        {item.label}
      </Link>
    </NavigationMenu.Item>
  );

  return (
    // Dialog.Root wraps the header so the menu button can be a real
    // Dialog.Trigger: Radix then owns aria-haspopup/aria-expanded and
    // restores focus to the button whenever the sheet closes.
    <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
      <header className={`site-header${compact ? " is-compact" : ""}`}>
        <div className="container-page header-inner">
          <Link href="/" className="brand-lockup" aria-label={`${brand.lockup} home`}>
            <span className="brand-mark">
              <Image
                src="/brand/cde-mark.png"
                alt=""
                width={500}
                height={500}
                sizes="(min-width: 64rem) 28px, 24px"
              />
            </span>
            <span className="brand-word">{brand.lockup}</span>
          </Link>

          {/* Desktop: links + Services dropdown + CTA (≥1024) */}
          <NavigationMenu.Root
            className="nav-desktop"
            delayDuration={250}
            value={navPanel}
            onValueChange={setNavPanel}
          >
            <NavigationMenu.List className="nav-list">
              {renderLink(about)}
              {renderLink(team)}

              <NavigationMenu.Item>
                <NavigationMenu.Trigger
                  className="nav-trigger"
                  data-active={servicesActive ? "" : undefined}
                >
                  Services <Chevron />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="mega">
                  <ul className="mega-grid">
                    {servicePages.map((service, i) => (
                      <NavigationMenu.Item key={service.slug} asChild>
                        <Link
                          className="mega-link"
                          href={`/${service.slug}/`}
                          aria-current={
                            pathname === `/${service.slug}/` ? "page" : undefined
                          }
                          onClick={closePanel}
                          style={{ "--i": i } as React.CSSProperties}
                        >
                          <span className="mega-title">{service.title}</span>
                          <span className="mega-desc">{service.description}</span>
                        </Link>
                      </NavigationMenu.Item>
                    ))}
                  </ul>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              {renderLink(editorials)}
              {renderLink(contactLink)}
            </NavigationMenu.List>
            <NavigationMenu.Viewport className="mega-viewport" />
          </NavigationMenu.Root>

          <div className="header-actions">
            <Button href={contact.ctaHref} className="header-cta">
              {contact.ctaLabel}
            </Button>
            <Dialog.Trigger asChild>
              <button type="button" className="menu-button">
                <MenuIcon /> Menu
              </button>
            </Dialog.Trigger>
          </div>
        </div>
      </header>

      {/* Mobile: full-screen sheet, focus trapped by Radix Dialog (build prompt §2).
          open state is owned here and reset on route change (see component docs). */}
      <Dialog.Portal>
        <Dialog.Content
          className="menu-panel"
          aria-describedby={undefined}
          aria-label="Menu"
        >
          <div className="menu-head">
            <Link
              href="/"
              className="brand-lockup"
              aria-label={`${brand.lockup} home`}
              onClick={closeMenu}
            >
              <span className="brand-mark">
                <Image
                  src="/brand/cde-mark.png"
                  alt=""
                  width={500}
                  height={500}
                  sizes="24px"
                />
              </span>
              <span className="brand-word">{brand.lockup}</span>
            </Link>
            <Dialog.Close className="menu-close">Close</Dialog.Close>
          </div>

          <ul className="menu-links">
            <li style={{ "--i": 0 } as React.CSSProperties}>
              <Link
                className="menu-link"
                href="/smes/"
                aria-current={
                  servicePages.some((s) => pathname.startsWith(`/${s.slug}/`))
                    ? "page"
                    : undefined
                }
                onClick={closeMenu}
              >
                Services
              </Link>
              <ul className="menu-sub">
                {servicePages.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/${service.slug}/`}
                      aria-current={
                        pathname === `/${service.slug}/` ? "page" : undefined
                      }
                      onClick={closeMenu}
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {[about, team, editorials, contactLink].map((item, i) => (
              <li key={item.href} style={{ "--i": i + 1 } as React.CSSProperties}>
                <Link
                  className="menu-link"
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="menu-foot" style={{ "--i": 5 } as React.CSSProperties}>
            <Button href={contact.ctaHref}>{contact.ctaLabel}</Button>
            <a href={contact.phone.href} onClick={closeMenu}>
              {contact.phone.label}
            </a>
            <a href={contact.email.href} onClick={closeMenu}>
              {contact.email.label}
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
