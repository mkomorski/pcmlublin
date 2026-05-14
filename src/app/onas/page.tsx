import { buildPageMetadata } from "../seo-config";

export const metadata = buildPageMetadata({
  path: "onas",
  title: "O nas",
  description:
    "PCM Oddział Lublin – historia, zarząd, czym się zajmujemy. Polskie Centrum Mediacji, mediacje sądowe i pozasądowe w Lublinie.",
});

export default function Onas() {
  return (
    <div>
      <h1>O nas</h1>
      <h3>Czym się zajmujemy</h3>
      <p>
        Polskie Centrum Mediacji powstało w 2000 roku. Organizacja liczy ponad 1000 członków i ma zasięg ogólnopolski. PCM Oddział Lublin powstał w 2012 roku i zrzesza mediatorów wpisanych na listę stałych mediatorów przy Sądzie Okręgowym w Lublinie. Działania naszej organizacji obejmują przede wszystkim prowadzenie mediacji sądowych w sprawach karnych, cywilnych i gospodarczych oraz mediacji pozasądowych.
      </p>
      <p>
        Drugim ważnym obszarem działalności jest popularyzowanie idei mediacji jako alternatywnej metody rozwiązywania sporów. Prowadzimy szkolenia informacyjne, kursy przygotowujące do prowadzenia mediacji oraz kursy doskonalące dla mediatorów.
      </p>
      <h3>Co nas wyróżnia</h3>
      <p>
        Dbamy o najwyższe kwalifikacje i umiejętności mediatorów – członkowie naszego stowarzyszenia spełniają określone kryteria dotyczące np. wykształcenia (wyższe – prawo, psychologia, socjologia, pedagogika), wieku, ukończenia specjalistycznych szkoleń, doświadczenia. Polskie Centrum Mediacji O/Lublin gwarantuje, iż mediacje są przeprowadzane z zachowaniem Standardów Polskiego Centrum Mediacji i Kodeksu Etyki Mediatora.
      </p>
      <h3>Zarząd PCM Oddział w Lublinie</h3>
      <p>
        <span className="gruby">Joanna Antoszewska-Komorska</span> – obecnie pełniona funkcja: prezes Zarządu PCM Oddział w Lublinie<br />
        <span className="mail">mediator@antoszewska.pl | 575 762 712</span><br /><br />
        <span className="gruby">Maria Leśniak-Gorgol</span> – Wiceprezes Zarządu<br />
        <span className="mail">gorgol.radca@gmail.com | 600149591</span><br /><br />
        <span className="gruby">Magdalena Zatorska</span> – Skarbnik<br />
        <span className="mail">mzatorska.pcmlublin@gmail.com | 722076767</span>
      </p>
      <h3>Komisja Rewizyjna</h3>
      <p>
        <span className="gruby">Edward Fiała</span> – przewodniczący<br />
        <span className="gruby">Maria Stępień</span> – sekretarz<br />
        <span className="gruby">Agnieszka Sikora</span> – członek
      </p>
    </div>
  );
}
