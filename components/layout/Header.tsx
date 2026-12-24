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
 * Radix NavigationMenu for the Services panel, Radix Dialog for the
 * full-screen mobile menu (focus trap, Esc, body scroll lock included).
 */
export function Header() {
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      >
        {item.label}
      </Link>
    </NavigationMenu.Item>
  );

  return (
    <>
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
          <NavigationMenu.Root className="nav-desktop" delayDuration={250}>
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
                    {servicePages.map((service) => (
                      <li key={service.slug}>
                        <Link
                          className="mega-link"
                          href={`/${service.slug}/`}
                          aria-current={
                            pathname === `/${service.slug}/` ? "page" : undefined
                          }
                        >
                          <span className="mega-title">{service.title}</span>
                          <span className="mega-desc">{service.description}</span>
                        </Link>
                      </li>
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
            <button
              type="button"
              className="menu-button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
            >
              <MenuIcon /> Menu
            </button>
          </div>
        </div>
      </header>

      {/* Mobile: full-screen sheet, focus trapped by Radix Dialog (build prompt §2) */}
      <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Dialog.Portal>
          <Dialog.Content
            className="menu-panel"
            aria-describedby={undefined}
            aria-label="Menu"
          >
            <div className="menu-head">
              <Link href="/" className="brand-lockup" aria-label={`${brand.lockup} home`}>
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
              <li>
                <Link
                  className="menu-link"
                  href="/smes/"
                  aria-current={
                    servicePages.some((s) => pathname.startsWith(`/${s.slug}/`))
                      ? "page"
                      : undefined
                  }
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
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              {[about, team, editorials, contactLink].map((item) => (
                <li key={item.href}>
                  <Link
                    className="menu-link"
                    href={item.href}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="menu-foot">
              <Button href={contact.ctaHref}>{contact.ctaLabel}</Button>
              <a href={contact.phone.href}>{contact.phone.label}</a>
              <a href={contact.email.href}>{contact.email.label}</a>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
