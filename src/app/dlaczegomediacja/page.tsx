import { buildPageMetadata } from "../seo-config";

export const metadata = buildPageMetadata({
  path: "dlaczegomediacja",
  title: "Dlaczego mediacja",
  description:
    "Zalety mediacji – porównanie z sądem i arbitrażem. Dlaczego warto wybrać mediację w Lublinie.",
});

export default function Dlaczegomediacja() {
  return (
    <div>
      <h1>Dlaczego mediacja?</h1>
      <h3>Zalety mediacji</h3>
      <p className="gruby" style={{ fontSize: 14 }}>
        Prezentujemy Państwu listę najważniejszych powodów, dla których warto wybrać właśnie mediację jako środek rozwiązania sporu:
      </p>
      <ul style={{ lineHeight: "22px", fontSize: 14 }}>
        <li>Mediacja zapewnia równorzędną pozycję uczestników konfliktu – każda ze stron ma możliwość wyrażenia swoich potrzeb, oczekiwań oraz obaw.</li>
        <li>Mediacja umożliwia stronom decydowanie o sposobie rozwiązania sporu i znalezienie rozwiązań satysfakcjonujących wszystkich.</li>
        <li>Mediacja koncentruje rozwiązania na przyszłych korzyściach.</li>
        <li>Czas trwania mediacji jest krótszy niż czas trwania postępowania sądowego.</li>
        <li>Mediacja jest bardziej komfortowa dla stron niż tradycyjne postępowanie sądowe – w mniej sformalizowanej, niestresującej atmosferze daje możliwość wypracowania własnych rozwiązań problematycznych kwestii.</li>
        <li>Mediacja jest poufna, pozwala na zachowanie prywatności i uniknięcie upublicznienia drażliwych tematów.</li>
        <li>Mediacja jest dobrowolna – na każdym etapie można zrezygnować z udziału w postępowaniu mediacyjnym.</li>
        <li>Koszty mediacji są znacznie niższe niż koszty postępowania sądowego. W mediacji realizowanej ze skierowania sądu istnieje możliwość zwolnienia od kosztów mediacji (stanowiącej koszty sądowe).</li>
        <li>W przypadku zawarcia ugody przed mediatorem w trakcie trwania postępowania sądowego sąd zwraca całość opłaty bądź 3/4 opłaty od pisma wszczynającego postępowanie w pierwszej instancji.</li>
      </ul>

      <h3>Analiza efektywności mediacji</h3>
      <table id="analiza" style={{ width: "100%" }}>
        <thead>
          <tr>
            <td style={{ width: "25%" }} />
            <td style={{ width: "25%" }}>Mediacja</td>
            <td style={{ width: "25%" }}>Sąd</td>
            <td style={{ width: "25%" }}>Arbitraż</td>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Koszty</strong></td><td>b. niskie</td><td>wysokie</td><td>wysokie</td></tr>
          <tr><td><strong>Czas</strong></td><td>b. krótki (kilka dni lub tygodni)</td><td>b. długi (lata)</td><td>długi (lata)</td></tr>
          <tr><td><strong>Kto decyduje</strong></td><td>strony</td><td>sędzia</td><td>arbiter</td></tr>
          <tr><td><strong>Kto kontroluje</strong></td><td>strony</td><td>prawnicy</td><td>prawnicy</td></tr>
          <tr><td><strong>Postępowanie dowodowe</strong></td><td>brak</td><td>b. sformalizowane</td><td>częściowo sformalizowane</td></tr>
          <tr><td><strong>Cel</strong></td><td>przyszłość</td><td>przeszłość</td><td>przeszłość</td></tr>
          <tr><td><strong>Komunikacja stron</strong></td><td>intensywna</td><td>brak</td><td>niewielka</td></tr>
          <tr><td><strong>Problemy z jurysdykcją</strong></td><td>brak</td><td>istnieją</td><td>niekiedy istnieją</td></tr>
          <tr><td><strong>Poziom satysfakcji</strong></td><td>duży</td><td>b. niski</td><td>niski</td></tr>
          <tr><td><strong>Rezultat</strong></td><td>sukces obydwu stron</td><td>sukces / przegrana</td><td>sukces / przegrana</td></tr>
          <tr><td><strong>Czynnik napięcia</strong></td><td>likwidacja stresu</td><td>kontynuacja stresu</td><td>kontynuacja stresu</td></tr>
        </tbody>
      </table>
    </div>
  );
}
