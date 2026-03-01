import type { Metadata } from "next";
import { MEDIATORS } from "@/data/content";
import { MediatorCard } from "@/components/MediatorCard";

export const metadata: Metadata = {
  title: "Mediatorzy",
  description:
    "Lista mediatorów Polskiego Centrum Mediacji Oddział w Lublinie – certyfikowani mediatorzy w sprawach cywilnych, rodzinnych, karnych i gospodarczych.",
};

export default function Mediatorzy() {
  return (
    <div>
      <h1>Mediatorzy</h1>
      {MEDIATORS.map((m) => (
        <MediatorCard key={m.name} name={m.name} bio={m.bio} image={m.image} />
      ))}
    </div>
  );
}
