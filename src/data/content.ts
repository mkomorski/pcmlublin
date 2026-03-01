/**
 * Dane mediatorów (używane na stronie /mediatorzy).
 */

export interface Mediator {
  name: string;
  bio: string;
  image: string;
}

export const MEDIATORS: Mediator[] = [
  {
    name: "Joanna Antoszewska-Komorska",
    image: "/img/ludzie/komorska.png",
    bio: `Absolwentka Wydziału Prawa i Administracji UMCS, kierunek Prawo. Ukończyła studia podyplomowe w zakresie mediacji sądowej i pozasądowej na Wydziale Nauk Społecznych KUL, Prawo Gospodarcze i Handlowe na Wydziale Prawa i Administracji UMCS oraz Prawo własności intelektualnej na Wydziale Prawa i Administracji Uniwersytetu Warszawskiego.

Posiada certyfikaty mediatora Polskiego Centrum Mediacji. Wpisana na listę stałych mediatorów prowadzoną przez Prezesa Sądu Okręgowego w Lublinie, Zamościu i Warszawie oraz do wykazu osób uprawnionych do prowadzenia mediacji w sprawach karnych i nieletnich. Od czerwca 2014 roku - do czerwca 2020 roku pełniła funkcję wiceprezesa Zarządu Polskiego Centrum Mediacji Oddziału w Lublinie.

Pasjonatka pozasądowych metod rozwiązywania sporów. O mediacji i zarządzaniu konfliktem pisze z pasją na FB w grupie LUB Mediacje i na fp Polskiego Centrum Mediacji Oddział w Lublinie.`,
  },
  {
    name: "Robert Kaszczyszyn",
    image: "/picrep.png",
    bio: `Członek Zespołu do Spraw Wprowadzenia Mediacji w Polsce. Współzałożyciel stowarzyszenia Polskie Centrum Mediacji. Mediacją zajmuje się od 1998 roku. Prowadzi mediacje w zakresie: mediacji karnych i nieletnich sprawców czynu karalnego, rodzinnych, cywilnych, pracowniczych i gospodarczych.

Certyfikowany trener, szkoleniowiec, doradca do spraw rozwiązywania konfliktów oraz superwizor w zakresie mediacji. Przeprowadził kilka tysięcy udokumentowanych mediacji. Wykładowca w dziedzinie mediacji na kilku wyższych uczelniach w Polsce. Członek Polskiego Centrum Mediacji Oddział w Lublinie.`,
  },
  {
    name: "Paweł Kłos",
    image: "/img/ludzie/klos.png",
    bio: `Od 2011r. zajmuje się zawodowo prowadzeniem mediacji sądowych i pozasądowych (w szczególności gospodarczych i pracowniczych). Wpisany na listę stałych mediatorów w sprawach cywilnych oraz na listę osób uprawnionych do przeprowadzania mediacji w sprawach karnych w Sądzie Okręgowym w Lublinie. Posiada kilkunastoletnie doświadczenie zawodowe, zapoczątkowane pracą w administracji państwowej, co pozwoliło na zrozumienie specyficznych mechanizmów mających miejsce na polu konfliktów obywatel – administracja – sądownictwo – przedsiębiorca. Absolwent Wydziału Prawa i Administracji Uniwersytetu im. Marii Curie-Skłodowskiej w Lublinie. Aktualnie doktorant WPiA UMCS Katedra Teorii i Filozofii Prawa Pracownia Mediacji, gdzie prowadzi zajęcia z zakresu wstępu do prawoznawstwa, logiki prawniczej oraz mediacji. W okresie maj 2013r. – luty 2018r. pełnił funkcję Prezesa Zarządu Polskiego Centrum Mediacji Oddziału w Lublinie. Prowadzi zajęcia, kursy i szkolenia dotyczące praktycznych elementów prawnych postępowania mediacyjnego w szkołach wyższych, instytucjach publicznych oraz dla podmiotów prywatnych. Członek zespołu problemowego ds. prawnych przy Zarządzie Głównym PCM w Warszawie.`,
  },
  {
    name: "Paweł Kłudka",
    image: "/img/ludzie/kludka.png",
    bio: `Absolwent Wydziału Prawa i Administracji UMCS w Lublinie – kierunek prawo. Posiada dyplom Studiów Podyplomowych – Planning & Marketing, University of Illinois at Urbana Champaign - USA. Ukończył Studia Podyplomowe na Wydziale Prawa i Administracji Uniwersytetu Łódzkiego w zakresie mediacji w sprawach gospodarczych z elementami wiedzy pozaprawnej. Ukończył specjalistyczne szkolenia dla mediatorów cywilnych i gospodarczych oraz karnych w Polskim Centrum Mediacji w Warszawie.

Jest stałym mediatorem w sprawach cywilnych, rodzinnych, gospodarczych i pracowniczych przy Sądzie Okręgowym w Lublinie, Zamościu i Warszawie. Jest także mediatorem w sprawach karnych - wpisanym do wykazu osób godnych zaufania prowadzonego przez Prezesa Sądu Okręgowego w Lublinie.

Posiada ponad dwudziestoletnią praktykę negocjatora handlowego oraz kilkunastoletnie doświadczenie menedżerskie w zarządzaniu i kierowaniu sprzedażą i obsługą przedsiębiorstw w Banku BPH S.A., Pekao S.A., Deutsche Bank.

Specjalizuje się w mediacjach: cywilnych, gospodarczych, rodzinnych i pracowniczych.`,
  },
];
