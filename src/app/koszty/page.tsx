import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Koszty mediacji",
  description:
    "Koszty mediacji sądowych i pozasądowych. Taryfikator opłat PCM Oddział w Lublinie, staże dla mediatorów.",
};

export default function Koszty() {
  return (
    <div>
      <h1>Koszty mediacji</h1>

      <h3>Mediacje sądowe</h3>
      <p>
        W sprawach rodzinnych, cywilnych, gospodarczych i pracowniczych koszty mediacji skierowanej przez sąd reguluje Rozporządzenie Ministra Sprawiedliwości z dnia 20 czerwca 2016 r. w sprawie wysokości wynagrodzenia i podlegających zwrotowi wydatków mediatora w postępowaniu cywilnym (poz. 921).
      </p>
      <ul style={{ fontSize: 14, textAlign: "justify", lineHeight: "22px" }}>
        <li>W sprawach o prawa majątkowe wynagrodzenie mediatora wynosi 1% wartości przedmiotu sporu, jednak nie mniej niż 150 złotych i nie więcej niż 2000 złotych za całość postępowania mediacyjnego.</li>
        <li>W sprawach, w których wartość przedmiotu sporu nie da się ustalić wynagrodzenie mediatora za pierwsze posiedzenie 150 złotych, a za każde kolejne 100 złotych, łącznie nie więcej niż 450 złotych.</li>
        <li>
          Zwrotowi podlegają udokumentowane i niezbędne wydatki mediatora poniesione w związku z przeprowadzeniem mediacji na pokrycie kosztów:
          <ol>
            <li>przejazdów – w wysokości i na warunkach określonych w przepisach dotyczących wysokości oraz warunków ustalania należności przysługujących pracownikowi zatrudnionemu w państwowej lub samorządowej jednostce sfery budżetowej z tytułu podróży służbowej;</li>
            <li>wynajmu pomieszczenia niezbędnego do przeprowadzenia posiedzenia mediacyjnego, w wysokości nieprzekraczającej 70 złotych za jedno posiedzenie – koszt za wynajem pomieszczeń PCM O/Lublin to – 30 złotych (Taryfikator Opłat Mediacyjnych Polskie Centrum Mediacji Oddział w Lublinie I pkt c);</li>
            <li>korespondencji, w wysokości nieprzekraczającej 30 złotych.</li>
          </ol>
        </li>
      </ul>
      <p className="gruby">Do podanych cen doliczany jest podatek VAT.</p>
      <p>
        Z dyspozycji art. 79 ust. 1 pkt 1 Ustawy z dnia 28 lipca 2005 r. o kosztach sądowych w sprawach cywilnych (Dz. U. z 2016 poz. 623) wynika, iż w chwili zawarcia ugody przed mediatorem, w toku prowadzonego postępowania strona nabywa prawo do zwrotu 3/4 uiszczonej opłaty należnej za wszczęcie przedmiotowej sprawy, zaś prawo do zwrotu całej opłaty wówczas gdy postępowanie zakończy się zawarciem ugody przed rozpoczęciem rozprawy przed sądem pierwszej instancji.
      </p>
      <p>W sprawach karnych oraz w sprawach dotyczących nieletniego sprawcy czynu karalnego koszty mediacji ponosi Skarb Państwa.</p>

      <h3>Mediacje pozasądowe</h3>
      <p>Mediacje pozasądowe wg cennika usług mediacyjnych PCM O/Lublin.</p>

      <div className="rozwijanka">
        <p style={{ fontWeight: "bold", textAlign: "center", marginTop: 0 }}>TARYFIKATOR OPŁAT MEDIACYJNYCH</p>
        <p style={{ fontWeight: "bold", textAlign: "center", marginTop: 0 }}>Polskiego Centrum Mediacji Oddział w Lublinie</p>

        <p><strong>I. Ceny obowiązujące w mediacjach pozasądowych:</strong></p>
        <p>1. Zainicjowanie mediacji – 200 zł netto</p>
        <p>2. Postępowanie mediacyjne:</p>
        <p>a) zryczałtowana kwota za prowadzenie czynności wstępnych – 100 zł netto (kwota bezzwrotna ulegająca rozliczeniu w kosztach postępowania mediacyjnego pokrywana przez podmiot wszczynający mediację)</p>
        <p>b) wysokość wynagrodzenia mediatora:</p>
        <p>– mediacje, w których nie da się ustalić wartości przedmiotu sporu:</p>
        <ul>
          <li>posiedzenia mediacyjne wstępne – 100 zł netto / każde (po jednym z każdą ze stron),</li>
          <li>posiedzenia mediacyjne wspólne – 300 zł netto / każde,</li>
          <li>mediacja pośrednia (strony nie spotykają się ze sobą): 150 zł netto / za każde posiedzenie mediacyjne; 500 zł netto – mediacja prowadzona za pomocą środków telekomunikacyjnych lub korespondencyjnie;</li>
        </ul>
        <p>– mediacje, w których wartość przedmiotu sporu jest możliwa do ustalenia:</p>
        <ul><li>1% WPS – jednak nie mniej niż 400 zł netto i nie więcej niż 20 000 zł netto.</li></ul>
        <p>c) wydatki związane z prowadzeniem postępowania mediacyjnego:</p>
        <ul>
          <li>zryczałtowana kwota za podnajem pomieszczeń PCM O/ w Lublinie – 70 zł/netto od posiedzenia;</li>
          <li>koszt korespondencji na podstawie rachunków/faktur od dostawcy usług pocztowych;</li>
          <li>inne koszty, w zależności od potrzeby, rozliczane są na podstawie dokumentów księgowych.</li>
        </ul>
        <p>3. Mediator może decydować o zmianie wysokości wynagrodzenia tylko w wyjątkowych sytuacjach.</p>
        <p>4. W przypadku korzystania przez mediatora z infrastruktury stowarzyszenia w trakcie realizacji mediacji sądowej obowiązują zapisy pkt I ppkt. 2 lit. c w zakresie wysokości zryczałtowanej kwoty za podnajem pomieszczeń PCM O/ w Lublinie – niniejsze jest realizowane na podstawie wystawionej przez PCM O/ w Lublinie faktury VAT.</p>
        <p>5. Do wszystkich podanych wyżej cen doliczany jest podatek VAT.</p>
        <p><strong>II. Cena za przeprowadzenie stażu – 1500,00 zł</strong></p>
        <p>1. Płatność następuje w dwóch ratach:</p>
        <ul>
          <li>a) 1000,00 zł po złożeniu formularza zgłoszeniowego a przed merytorycznym rozpoczęciem stażu,</li>
          <li>b) 500,00 zł po wydaniu decyzji o zakończeniu stażu.</li>
        </ul>
        <p>2. W przypadku nieuzasadnionej rezygnacji ze stażu obowiązuje kara umowna w wysokości 1000 zł.</p>
        <p>Taryfikator wchodzi w życie z dniem 1 grudnia 2022 r.</p>
        <p>/Zarząd PCM O/Lublin/</p>
      </div>
    </div>
  );
}
