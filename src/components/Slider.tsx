"use client";

import { useState, useEffect } from "react";

const SLIDES = [
  { id: 1, title: "Mediacje Lublin – Polskie Centrum Mediacji", text: "Jesteś w konflikcie, którego nie potrafisz rozwiązać? Zwróć się do nas!" },
  { id: 2, title: "Zostań mediatorem", text: "Prowadzimy staże dla mediatorów po kursach i studiach organizowanych przez PCM" },
];

export function Slider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length);
    }, 8000);
    return () => clearInterval(t);
  }, []);

  const slide = SLIDES[current];

  return (
    <div id="slider" className="slider">
      <div className="slider__container">
        <div className="slider__frame">
          <div className="slider__stage">
            {SLIDES.map((s, i) => (
              <div
                key={s.id}
                className="slajd"
                style={{
                  backgroundImage: `url(/img/slajdy/${s.id}.png)`,
                  display: i === current ? "block" : "none",
                }}
              />
            ))}
          </div>
          <div id="belka" className="slider__belka">
            <div className="slider__belka-inner">
              <div className="slider__belka-content">
                <p id="tytul" className="gruby">{slide.title}</p>
                <p id="tekst">{slide.text}</p>
              </div>
              <div className="belka-icon-wrap">
                <svg className="belka-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden width={28} height={28}>
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                </svg>
              </div>
            </div>
            <div className="slider__belka-spacer" />
          </div>
        </div>
      </div>
      <div id="dane">
        <span className="dane-wrap">
          <span className="dane-item">
            <svg className="dane-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
            <span className="dane-text">575-762-712</span>
          </span>
          <span className="dane-item">
            <svg className="dane-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <span className="dane-text">ul. Obrońców Pokoju 2A lok. 100, 20-030 Lublin</span>
          </span>
          <span className="dane-item">
            <svg className="dane-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            <span className="dane-text">biuro@pcmlublin.pl</span>
          </span>
        </span>
      </div>
    </div>
  );
}
