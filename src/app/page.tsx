import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Strona główna",
  description:
    "Polskie Centrum Mediacji Oddział w Lublinie – mediacje sądowe i pozasądowe. Lokal przy ul. Obrońców Pokoju, Lublin.",
};

export default function Home() {
  return (
    <div>
      <h1>PCM Lublin</h1>
      <h3 />
      <p>
        Polskie Centrum Mediacji Oddział w Lublinie działa od lutego 2012 r. i jest jednostką terenową stowarzyszenia Polskie Centrum Mediacji z siedzibą w Warszawie.
      </p>
      <p>
        Od września 2014r. funkcjonujemy w lokalu przy ul. Obrońców Pokoju, który jest w pełni przystosowany do prowadzenia postępowań mediacyjnych. Nowa siedziba naszego stowarzyszenia jest dogodnie położona (lokalizacja obok C.H. Plaza i Radia Lublin) oraz zapewnia spokój i komfort niezbędny dla osób uczestniczących w mediacji.
      </p>
    </div>
  );
}
