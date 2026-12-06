"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useScrollLock } from "@/lib/use-scroll-lock";

type NavLink = { href: string; label: string };

export function Header({ logo, links }: { logo: string; links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useScrollLock(open);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap bar">
        <a className="logo" href="/">
          {logo}
        </a>
        <nav className="desk-nav" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="burger" data-open={open ? "true" : "false"} />
        </button>
      </div>
      {open && mounted
        ? createPortal(
            <nav id="mobile-nav" className="mobile-nav" aria-label="Primary">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    const id = link.href.split("#")[1];
                    setOpen(false);
                    window.setTimeout(() => {
                      if (!id) return;
                      window.history.pushState(null, "", `/#${id}`);
                      document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
                    }, 40);
                  }}
                >
                  <span>{link.label}</span>
                  <span className="nav-index">0{index + 1}</span>
                </a>
              ))}
            </nav>,
            document.body,
          )
        : null}
    </header>
  );
}
