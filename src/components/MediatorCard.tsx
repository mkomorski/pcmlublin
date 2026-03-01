"use client";

import { useState } from "react";
import type { Mediator } from "@/data/content";

export function MediatorCard({ name, bio, image }: Mediator) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="osoba">
      <img src={image} alt={name} width={100} height={100} />
      <div className="osoba2">
        <p className="b">{name}</p>
        <p className="bio" style={{ maxHeight: expanded ? 2000 : 60 }}>{bio}</p>
      </div>
      <p style={{ clear: "both" }} />
      <button
        type="button"
        className="przycisk3"
        style={{ float: "right" }}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "zwiń" : "czytaj więcej"}
      </button>
      <p style={{ clear: "both" }} />
    </div>
  );
}
