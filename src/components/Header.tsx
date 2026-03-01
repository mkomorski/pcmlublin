import Link from "next/link";

export function Header() {
  return (
    <div id="top">
      <div id="top2">
        <Link href="/">
          {/* Skopiuj img/ z starej aplikacji do public/img/ */}
          <img id="logo" src="/img/logo.png" alt="PCM" width={120} height={40} />
        </Link>
        <Link href="/kontakt">Kontakt</Link>
        <a href="https://www.facebook.com/PolskieCentrumMediacjiOLublin/?fref=ts" target="_blank" rel="noopener noreferrer">FB</a>
        <Link href="/mediatorzy">Mediatorzy</Link>
        <Link href="/onas">O nas</Link>
        <Link href="/">Strona Główna</Link>
        <p className="clear" />
      </div>
    </div>
  );
}
