import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { imie, adres, tresc } = body;

    if (!imie || !adres || !tresc) {
      return NextResponse.json({ error: "Brak wymaganych pól" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(adres)) {
      return NextResponse.json({ error: "Nieprawidłowy adres e-mail" }, { status: 400 });
    }

    // Tutaj możesz podłączyć wysyłkę e-mail (np. Resend, Nodemailer, SendGrid).
    // Na razie zwracamy sukces – w produkcji skonfiguruj SMTP lub API.
    // Przykład z Resend: await resend.emails.send({ from, to, subject, html });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Błąd serwera" }, { status: 500 });
  }
}
