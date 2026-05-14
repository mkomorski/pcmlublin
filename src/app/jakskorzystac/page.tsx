import { buildPageMetadata } from "../seo-config";

export const metadata = buildPageMetadata({
  path: "jakskorzystac",
  title: "Jak skorzystać z mediacji",
  description:
    "Jak skorzystać z mediacji – skierowanie sądu lub wniosek o mediację. PCM Oddział w Lublinie.",
});

export default function Jakskorzystac() {
  return (
    <div style={{ marginTop: 20, fontSize: 14, lineHeight: 1.6 }}>
      <h1>Jak skorzystać z mediacji?</h1>
      <p className="gruby">Istnieją dwa sposoby na skorzystanie z mediacji:</p>
      <ul>
        <li>
          Na podstawie skierowania sądu. Postanowienie o skierowaniu do mediacji może wydać sąd z inicjatywy własnej lub na podstawie wniosku pokrzywdzonego – oskarżonego/stron postępowania cywilnego. Wniosek nie musi być sformułowany na piśmie, wystarczy wnieść prośbę ustnie na posiedzeniu sądowym do sędziego prowadzącego sprawę o skierowanie sprawy do mediacji.
        </li>
        <li>
          Na podstawie złożenia wniosku o przeprowadzenie mediacji (spełnia rolę pozwu w postępowaniu mediacyjnym, jest jednak dużo prostszym i łatwiejszym w przygotowaniu pismem). Mediacja pozasądowa może zostać zainicjowana przez same strony jak również inne podmioty np. sąsiad, właściciel firmy, w której między pracownikami tli się konflikt, sam mediator itp. Następnie strony zgłaszają się do wybranego ośrodka mediacyjnego i spotykają z mediatorem. Celem takiego spotkania jest rozmowa o problemie oraz możliwościach jego rozwiązania w drodze mediacji.
        </li>
      </ul>
    </div>
  );
}
