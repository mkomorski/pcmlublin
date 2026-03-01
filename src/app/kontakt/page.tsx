import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontakt do PCM Oddział Lublin: ul. Obrońców Pokoju 2A lok. 100, tel. 692-074-422, pcmlublin1@mediator.org.pl. Mapa dojazdu i formularz.",
};

export default function Kontakt() {
  return (
    <div>
      <h1>Kontakt</h1>
      <h2>Dane kontaktowe</h2>
      <h3>Adres: ul. Obrońców Pokoju 2A lok. 100, 20-030 Lublin</h3>
      <h3>Telefon: 692-074-422</h3>
      <h3>E-mail: pcmlublin1@mediator.org.pl</h3>

      <h2>Mapa dojazdu</h2>
      <iframe
        className="map-iframe"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d624.3983908855605!2d22.54595427343852!3d51.24497977119877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47225764432c79c5%3A0x6ada4a26c15f246e!2zT2Jyb8WEY8OzdyBQb2tvanUsIEx1Ymxpbg!5e0!3m2!1spl!2spl!4v1456342555536"
        allowFullScreen
        title="Mapa dojazdu"
      />

      <h2>Formularz kontaktowy</h2>
      <ContactForm />
    </div>
  );
}
