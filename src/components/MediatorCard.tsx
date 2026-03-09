"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { Mediator } from "@/data/content";

const MEDIATOR_IMAGE_SIZE = 100;

function formatBio(text: string) {
  const blocks = text.split(/\n\n+/).filter(Boolean);
  const result: React.ReactNode[] = [];
  blocks.forEach((block, i) => {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    const bulletStart = lines.findIndex((l) => l.startsWith("• "));
    if (bulletStart === -1) {
      result.push(
        <p key={`${i}-p`} className="mediator-bio-p">
          {block.trim()}
        </p>
      );
      return;
    }
    if (bulletStart > 0) {
      result.push(
        <p key={`${i}-p`} className="mediator-bio-p">
          {lines.slice(0, bulletStart).join(" ")}
        </p>
      );
    }
    const listItems = lines.slice(bulletStart).filter((l) => l.startsWith("• ")).map((l) => l.slice(2));
    if (listItems.length > 0) {
      result.push(
        <ul key={`${i}-ul`} className="mediator-bio-list">
          {listItems.map((item, j) => (
            <li key={j}>{item}</li>
          ))}
        </ul>
      );
    }
  });
  return result;
}

export function MediatorCard({ name, bio, image }: Mediator) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="mediator-card">
      <div className="mediator-card__photo">
        <Image
          src={image}
          alt={name}
          width={MEDIATOR_IMAGE_SIZE}
          height={MEDIATOR_IMAGE_SIZE}
          sizes="(max-width: 480px) 64px, (max-width: 768px) 80px, 100px"
          unoptimized
        />
      </div>
      <div className="mediator-card__body">
        <p className="mediator-card__name">{name}</p>
        <div className="mediator-card__bio" style={{ maxHeight: expanded ? 2000 : 60 }}>
          {formatBio(bio)}
        </div>
        <button
          type="button"
          className="mediator-card__toggle przycisk3"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "zwiń" : "czytaj więcej"}
        </button>
      </div>
    </article>
  );
}
