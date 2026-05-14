import { buildPageMetadata } from "../seo-config";

export const metadata = buildPageMetadata({
  path: "przebieg",
  title: "Przebieg mediacji",
  description:
    "Etapy mediacji – wstępne posiedzenia, posiedzenie z obiema stronami, ugoda. PCM Lublin.",
});

export default function Przebieg() {
  return (
    <div>
      <h1>Przebieg mediacji</h1>
      <h3>Etap pierwszy</h3>
      <p>
        Wstępne posiedzenia mediacyjne z każdą ze stron. Strony zapoznają się z instytucją mediacji, jej przebiegiem i zasadami. Ustalane są indywidualne zasady współpracy i zakreślany czas trwania mediacji. Strony przedstawiają swoje wizje problemu, potrzeby i oczekiwania.
      </p>
      <h3>Etap drugi</h3>
      <p>
        Posiedzenie mediacyjne z udziałem obu stron (możliwe jest przeprowadzenie więcej niż jednego posiedzenia mediacyjnego z stroną lub stronami). Istnieje możliwość prowadzenia mediacji pośredniej – strony nie kontaktują się ze sobą, ustalenia przekazuje mediator. W trakcie spotkania wspólnego definiowana jest lista problemów do rozwiązania, strony mają okazję poznać wersję wydarzeń drugiej strony, jej potrzeby i oczekiwania oraz zaproponować sposoby rozwiązania konfliktu. Strony wspólnie poszukują rozwiązań i pracują nad porozumieniem.
      </p>
      <h3>Etap trzeci</h3>
      <p>Etap ten polega na sporządzeniu i podpisaniu ugody (jeśli do takiej dochodzi).</p>
    </div>
  );
}
