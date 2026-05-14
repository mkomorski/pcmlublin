import { buildPageMetadata } from "../seo-config";

export const metadata = buildPageMetadata({
  path: "omediacji",
  title: "O mediacji",
  description:
    "Czym jest mediacja, mocne strony i cel mediacji. Polskie Centrum Mediacji Oddział w Lublinie.",
});

export default function Omediacji() {
  return (
    <div>
      <h1>O mediacji</h1>
      <h3>Czym jest mediacja?</h3>
      <p>
        Mediacja to „królowa ADR” (ang. Alternative Dispute Resolution – alternatywne metody rozwiązywania sporów). To miano jest w pełni usprawiedliwione – mediacja jest skuteczna, szybka, poufna i dużo mniej kosztowna niż postępowanie sądowe. W mediacji rozwiązanie wypracowują sami uczestnicy sporu – osoby, które najlepiej wiedzą, co się stało i co w danej sytuacji będzie dla nich najbardziej korzystne. Nad sprawnością tego procesu czuwa mediator – osoba neutralna i bezstronna posiadająca szczególne umiejętności w zakresie zarządzania konfliktem.
      </p>
      <h3>Mocne strony</h3>
      <p>
        Jest to mniej czasochłonne, kosztowne i stresogenne niż tradycyjny proces sądowy – pozwala w spokojnej, życzliwej atmosferze przeanalizować konflikt, przyjrzeć się swoim oczekiwaniom i potrzebom oraz poznać punkt widzenia innych uczestników sporu. Mediacja daje nieograniczone możliwości w poszukiwaniu rozwiązań satysfakcjonujących strony konfliktu. Jako procedura poufna pozwala również na zachowanie prywatności sporu – kwestie intymne, osobiste nie są ujawniane publicznie.
      </p>
      <h3>Cel mediacji</h3>
      <p>
        W mediacji dąży się do wypracowania przez strony zadowalającej ugody oraz do naprawienia lub zadośćuczynienia szkody/krzywdy doznanej przez osobę pokrzywdzoną. Mediacja pozwala na zrozumienie racji drugiej strony, co umożliwia poprawę komunikacji i relacji pomiędzy uczestnikami sporu. Takie działania wspomagają budowanie poczucia odpowiedzialności za swoje decyzje i czyny u stron mediacji i dają im możliwość współdecydowania we własnej sprawie.
      </p>
    </div>
  );
}
