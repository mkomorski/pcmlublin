"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="top" className="header">
      <div className="header__inner">
        <Link
          href="/"
          className={`header__logo-link${scrolled ? " header__logo-link--scrolled" : ""}`}
          aria-label="Strona główna"
        >
          <img className="header__logo" src="/img/logo.png" alt="PCM" width={120} height={120} />
        </Link>
        <nav className="header__nav" aria-label="Główne menu">
          <Link href="/" className="header__nav-link">Home</Link>
          <Link href="/onas" className="header__nav-link">O nas</Link>
          <Link href="/mediatorzy" className="header__nav-link">Mediatorzy</Link>
          <a href="https://www.facebook.com/PolskieCentrumMediacjiOLublin/?fref=ts" className="header__nav-link" target="_blank" rel="noopener noreferrer">FB</a>
          <Link href="/kontakt" className="header__nav-link">Kontakt</Link>
        </nav>
      </div>
    </header>
  );
}
