import Link from "next/link";

export function Sidebar() {
  return (
    <div id="left">
      <div id="omediacji">O mediacji</div>
      <Link className="menu" href="/dlaczegomediacja">Dlaczego mediacja</Link>
      <Link className="menu" href="/koszty">Koszty mediacji</Link>
      <a className="menu" target="_blank" rel="noopener noreferrer" href="https://ms.gov.pl/pl/dzialalnosc/mediacje/publikacje-akty-prawne-statystyki/">Mediacja w aktach prawnych</a>
      <Link className="menu" href="/rodzajemediacji">Rodzaje mediacji</Link>
      <Link className="menu" href="/przebieg">Przebieg mediacji</Link>
      <Link className="menu" href="/jakskorzystac" style={{ border: 0 }}>Jak skorzystać z mediacji</Link>
    </div>
  );
}
