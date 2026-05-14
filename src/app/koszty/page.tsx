import { buildPageMetadata } from "../seo-config";

export const metadata = buildPageMetadata({
  path: "koszty",
  title: "Koszty mediacji",
  description:
    "Koszty mediacji sądowych i pozasądowych. Taryfikator opłat PCM Oddział w Lublinie, staże dla mediatorów.",
});

export default function Koszty() {
  return (
    <div>
      <h1>Koszty mediacji</h1>

      <h3>Mediacje sądowe</h3>
      <p>
        W sprawach rodzinnych, cywilnych, gospodarczych i pracowniczych koszty mediacji skierowanej przez sąd reguluje Rozporządzenie Ministra Sprawiedliwości z dnia 12 lutego 2026r. w sprawie wysokości wynagrodzenia i podlegających zwrotowi wydatków mediatora w postępowaniu cywilnym (Dz.U. z 2026 r. poz. 170), obowiązujące od 17 lutego 2026r.
      </p>
      <ul style={{ fontSize: 14, textAlign: "justify", lineHeight: "22px" }}>
        <li>
          <strong>Sprawy o prawa majątkowe o wartości przedmiotu sporu do 200 000 zł</strong> – wynagrodzenie mediatora wynosi 2% wartości przedmiotu sporu, jednak niemniej niż 300 złotych i niewięcej niż 4 000 złotych za całość postępowania mediacyjnego. <strong>Powyżej 200 000 zł</strong> – wynagrodzenie wynosi 4 000 złotych oraz 1% od nadwyżki ponad 200 000 złotych, niewięcej jednak niż 8 000 złotych za całość. Wynagrodzenie zaokrągla się w górę do pełnego złotego.
        </li>
        <li>
          <strong>Sprawy o prawa majątkowe bez możliwości ustalenia wartości oraz sprawy o prawa niemajątkowe</strong> – wynagrodzenie za pierwsze posiedzenie 300 złotych, za każde kolejne 200 złotych, łącznie niewięcej niż 900 złotych za całość postępowania mediacyjnego.
        </li>
        <li>
          W sprawach, o których mowa wyżej, <strong>wynagrodzenie za postępowanie mediacyjne bez posiedzenia mediacyjnego</strong> wynosi 300 złotych za całość.
        </li>
        <li>
          <strong>Zwrotowi podlegają</strong> udokumentowane i niezbędne wydatki mediatora poniesione w związku z przeprowadzeniem mediacji na pokrycie kosztów:
          <ol>
            <li>przejazdów – w wysokości i na warunkach określonych w przepisach dotyczących wysokości oraz warunków ustalania należności przysługujących pracownikowi zatrudnionemu w państwowej lub samorządowej jednostce sfery budżetowej z tytułu podróży służbowej;</li>
            <li>najmu pomieszczenia niezbędnego do przeprowadzenia posiedzenia mediacyjnego – w wysokości nieprzekraczającej 110 złotych za jedno posiedzenie (koszt wynajmu pomieszczeń PCM O/Lublin – 100 złotych, Taryfikator Opłat Mediacyjnych PCM O/Lublin I ppkt. 2 lit. c);</li>
            <li>korespondencji – w wysokości nieprzekraczającej 50 złotych.</li>
          </ol>
        </li>
        <li>
          W razie <strong>nieprzystąpienia stron do mediacji</strong> mediatorowi przysługuje zwrot poniesionych wydatków w wysokości nieprzekraczającej 110 złotych.
        </li>
      </ul>
      <p className="gruby">Wynagrodzenie i wydatki mediatora będącego podatnikiem VAT podwyższa się o kwotę podatku od towarów i usług zgodnie z przepisami o VAT.</p>
      <p style={{ fontSize: 14 }}>
        <em>Sprawy skierowane przez sąd do mediacji przed 17 lutego 2026 r. rozliczane są na podstawie przepisów dotychczasowych.</em>
      </p>
      <p>
        Z dyspozycji art. 79 ust. 1 pkt 1 Ustawy z dnia 28 lipca 2005 r. o kosztach sądowych w sprawach cywilnych (Dz. U. z 2016 poz. 623) wynika, iż w chwili zawarcia ugody przed mediatorem, w toku prowadzonego postępowania strona nabywa prawo do zwrotu 3/4 uiszczonej opłaty należnej za wszczęcie przedmiotowej sprawy, zaś prawo do zwrotu całej opłaty wówczas gdy postępowanie zakończy się zawarciem ugody przed rozpoczęciem rozprawy przed sądem pierwszej instancji.
      </p>
      <p>W sprawach karnych oraz w sprawach dotyczących nieletniego sprawcy czynu karalnego koszty mediacji ponosi Skarb Państwa.</p>

      <h3>Mediacje pozasądowe</h3>
      <p>Mediacje pozasądowe wg cennika usług mediacyjnych PCM O/Lublin.</p>

      <div
        className="rozwijanka"
        style={{ fontSize: 14, lineHeight: "22px", textAlign: "justify" }}
      >
        <p
          style={{
            fontWeight: "bold",
            textAlign: "center",
            marginTop: 0,
            marginBottom: 0,
          }}
        >
          TARYFIKATOR OPŁAT MEDIACYJNYCH
        </p>
        <p
          style={{
            fontWeight: "bold",
            textAlign: "center",
            marginTop: "0.25em",
            marginBottom: "1em",
          }}
        >
          POLSKIEGO CENTRUM MEDIACJI ODDZIAŁ W LUBLINIE
        </p>

        <h4 style={{ fontSize: 14, marginTop: "1em", marginBottom: "0.5em" }}>
          I. Ceny obowiązujące w mediacjach pozasądowych:
        </h4>
        <ol style={{ marginTop: 0, paddingLeft: "1.25rem" }}>
          <li style={{ marginBottom: "0.75em" }}>Zainicjowanie mediacji – 100 zł netto.</li>
          <li style={{ marginBottom: "0.75em" }}>
            <span>Postępowanie mediacyjne:</span>
            <ol
              type="a"
              style={{ marginTop: "0.5em", marginBottom: 0, paddingLeft: "1.25rem" }}
            >
              <li style={{ marginBottom: "0.75em" }}>
                zryczałtowana kwota za prowadzenie czynności wstępnych – 100 zł netto
                (kwota bezzwrotna ulegająca rozliczeniu w kosztach postępowania mediacyjnego
                pokrywana przez podmiot wszczynający mediację);
              </li>
              <li style={{ marginBottom: "0.75em" }}>
                wysokość wynagrodzenia mediatora:
                <p style={{ margin: "0.5em 0 0" }}>
                  <span aria-hidden>–</span> mediacje, w których nie da się ustalić wartości
                  przedmiotu sporu:
                </p>
                <ul style={{ margin: "0.35em 0 0.75em", paddingLeft: "1.25rem" }}>
                  <li>
                    posiedzenia mediacyjne wstępne – 200 zł netto / każde (po jednym z
                    każdą ze stron),
                  </li>
                  <li>posiedzenia mediacyjne wspólne – 300 zł netto / każde,</li>
                  <li>
                    mediacja pośrednia (strony nie spotykają się ze sobą):
                    <ul style={{ margin: "0.35em 0 0", paddingLeft: "1.25rem" }}>
                      <li>200 zł netto / za każde posiedzenie mediacyjne,</li>
                      <li>
                        500 zł netto – mediacja prowadzona za pomocą środków
                        telekomunikacyjnych lub korespondencyjnie,
                      </li>
                    </ul>
                  </li>
                </ul>
                <p style={{ margin: "0.5em 0 0" }}>
                  <span aria-hidden>–</span> mediacje, w których wartość przedmiotu sporu
                  jest możliwa do ustalenia:
                </p>
                <ul style={{ margin: "0.35em 0 0.75em", paddingLeft: "1.25rem" }}>
                  <li>
                    2% wartości przedmiotu sporu do kwoty 200 000 zł – jednak nie mniej niż
                    400 zł netto i nie więcej niż 20 000 zł netto,
                  </li>
                  <li>
                    4000 zł netto przy wartości przedmiotu sporu powyżej kwoty 200 000 zł – oraz
                    1% wartości od nadwyżki ponad 200 000 zł, nie więcej niż 20 000 zł netto.
                  </li>
                </ul>
              </li>
              <li>
                wydatki związane z prowadzeniem postępowania mediacyjnego:
                <ul style={{ margin: "0.35em 0 0", paddingLeft: "1.25rem" }}>
                  <li>
                    zryczałtowana kwota za podnajem pomieszczeń PCM O/ w Lublinie – 100 zł
                    netto od posiedzenia;
                  </li>
                  <li>
                    koszt korespondencji na podstawie rachunków/faktur od dostawcy usług
                    pocztowych;
                  </li>
                  <li>
                    inne koszty, w zależności od potrzeby, rozliczane są na podstawie
                    dokumentów księgowych.
                  </li>
                </ul>
              </li>
            </ol>
          </li>
          <li style={{ marginBottom: "0.75em" }}>
            Mediator może decydować o zmianie wysokości wynagrodzenia tylko w
            wyjątkowych sytuacjach.
          </li>
          <li style={{ marginBottom: "0.75em" }}>
            W przypadku korzystania przez mediatora z infrastruktury stowarzyszenia w
            trakcie realizacji mediacji sądowej obowiązują zapisy pkt I ppkt. 2 lit. c w
            zakresie wysokości zryczałtowanej kwoty za podnajem pomieszczeń PCM O/ w
            Lublinie – niniejsze jest realizowane na podstawie wystawionej przez PCM O/ w
            Lublinie faktury VAT.
          </li>
          <li>Do wszystkich podanych wyżej cen doliczany jest podatek VAT.</li>
        </ol>

        <h4 style={{ fontSize: 14, marginTop: "1.25em", marginBottom: "0.5em" }}>
          II. Cena za przeprowadzenie stażu – 2000 zł
        </h4>
        <ol style={{ marginTop: 0, paddingLeft: "1.25rem" }}>
          <li style={{ marginBottom: "0.75em" }}>
            Płatność następuje w dwóch ratach:
            <ol
              type="a"
              style={{ marginTop: "0.5em", marginBottom: 0, paddingLeft: "1.25rem" }}
            >
              <li>
                1000 zł po złożeniu formularza zgłoszeniowego, a przed merytorycznym
                rozpoczęciem stażu,
              </li>
              <li>1000 zł po wydaniu decyzji o zakończeniu stażu.</li>
            </ol>
          </li>
          <li>
            W przypadku nieuzasadnionej rezygnacji ze stażu obowiązuje kara umowna w
            wysokości 1000 zł.
          </li>
        </ol>

        <p style={{ marginTop: "1.25em", marginBottom: "0.35em" }}>
          Taryfikator wchodzi w życie z dniem 20 kwietnia 2026r.
        </p>
        <p style={{ margin: 0 }}>/Zarząd PCM O/Lublin/</p>
      </div>
    </div>
  );
}
