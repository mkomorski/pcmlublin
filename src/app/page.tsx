import { buildPageMetadata } from "./seo-config";

export const metadata = buildPageMetadata({
  path: "",
  title: "Mediacje Lublin – sądowe i pozasądowe",
  description:
    "Mediacje Lublin: Polskie Centrum Mediacji – oddział w Lublinie. Mediacje sądowe i pozasądowe, mediatorzy, kontakt. ul. Obrońców Pokoju.",
});

export default function Home() {
  return (
    <div>
      <h1>Mediacje Lublin – Polskie Centrum Mediacji</h1>
      <h3 />
      <p>
        Szukasz mediacji w Lublinie? Polskie Centrum Mediacji Oddział w Lublinie działa od lutego 2012 r. i jest jednostką terenową stowarzyszenia Polskie Centrum Mediacji z siedzibą w Warszawie.
      </p>
      <p>
        Od września 2014r. funkcjonujemy w lokalu przy ul. Obrońców Pokoju, który jest w pełni przystosowany do prowadzenia postępowań mediacyjnych. Nowa siedziba naszego stowarzyszenia jest dogodnie położona (lokalizacja obok C.H. Plaza i Radia Lublin) oraz zapewnia spokój i komfort niezbędny dla osób uczestniczących w mediacji.
      </p>
    </div>
  );
}
