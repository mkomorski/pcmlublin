import { buildPageMetadata } from "../seo-config";

export const metadata = buildPageMetadata({
  path: "rodzajemediacji",
  title: "Rodzaje mediacji",
  description:
    "Mediacje sądowe i pozasądowe: karne, cywilne, rodzinne, gospodarcze, pracownicze. PCM Lublin.",
});

export default function Rodzajemediacji() {
  return (
    <div style={{ fontSize: 14, lineHeight: 1.6 }}>
      <h1>Rodzaje mediacji</h1>
      <h3>Mediacje sądowe</h3>
      <p className="gruby">Mediacje ofiara – sprawca</p>
      <ul>
        <li>karna – podmiotem, który kieruje sprawę do postępowania mediacyjnego jest organ prowadzący sprawę (sąd, prokurator)</li>
        <li>z udziałem nieletniego sprawcy czynu karalnego</li>
      </ul>
      <p className="gruby">Mediacje sądowe cywilne (cywilne ponieważ podstawą do ich realizacji jest kodeks postępowania cywilnego)</p>
      <ul>
        <li>rodzinne (o rozwód lub separację, o kontakty z dziećmi)</li>
        <li>cywilne (podział majątku, dział spadku, sąsiedzkie itp.)</li>
        <li>gospodarcze</li>
        <li>pracownicze</li>
      </ul>
      <h3>Mediacje pozasądowe</h3>
      <ul>
        <li>rodzinne (warunki rozwodu, o kontakty z dziećmi)</li>
        <li>gospodarcze</li>
        <li>cywilne (podział majątku, dział spadku, sąsiedzkie itp.)</li>
        <li>pracownicze</li>
        <li>oświatowe (szkolne i rówieśnicze)</li>
        <li>społeczne (międzykulturowe, przygraniczne)</li>
      </ul>
    </div>
  );
}
