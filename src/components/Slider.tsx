"use client";

import { useState, useEffect } from "react";

const SLIDES = [
  { id: 1, title: "Masz prawo do mediacji!", text: "Jesteś w konflikcie, którego nie potrafisz rozwiązać? Zwróć się do nas!" },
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
    <div id="slider">
      <div id="slider2">
        <div id="slider3">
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
          <div id="belka">
            <div style={{ float: "left", width: "50%", background: "rgba(0, 0, 0, 0.7)", height: "100%" }}>
              <div style={{ float: "left", width: "90%", height: "100%" }}>
                <div id="tresc" style={{ marginRight: 20, marginLeft: 20, marginTop: 20 }}>
                  <p id="tytul" className="gruby">{slide.title}</p>
                  <p id="tekst">{slide.text}</p>
                </div>
              </div>
              <div style={{ float: "right", width: "10%", lineHeight: "150px", textAlign: "center", background: "#3e6696", height: "100%" }}>
                <img src="/img/arrow.png" alt="" width={24} height={24} />
              </div>
              <p className="clear" />
            </div>
            <div style={{ float: "left", width: "50%" }} />
            <p className="clear" />
          </div>
        </div>
        <p className="clear" />
      </div>
      <div id="dane">
        Tel.: 692-074-422 | Adres: ul. Obrońców Pokoju 2A lok. 100, 20-030 Lublin | E-mail: pcmlublin1@mediator.org.pl
      </div>
    </div>
  );
}
