import { buildPageMetadata } from "../seo-config";
import { MEDIATORS } from "@/data/content";
import { MediatorCard } from "@/components/MediatorCard";

export const metadata = buildPageMetadata({
  path: "mediatorzy",
  title: "Mediatorzy",
  description:
    "Lista mediatorów Polskiego Centrum Mediacji Oddział w Lublinie – certyfikowani mediatorzy w sprawach cywilnych, rodzinnych, karnych i gospodarczych.",
});

export default function Mediatorzy() {
  const surname = (name: string) => name.split(/\s+/).pop() ?? name;
  const sorted = [...MEDIATORS].sort((a, b) =>
    surname(a.name).localeCompare(surname(b.name), "pl")
  );
  return (
    <div className="mediatorzy-page">
      <h1>Mediatorzy</h1>
      <div className="mediator-list">
        {sorted.map((m) => (
          <MediatorCard key={m.name} name={m.name} bio={m.bio} image={m.image} />
        ))}
      </div>
    </div>
  );
}
