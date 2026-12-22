import { NextResponse } from "next/server";
import Stripe from "stripe";
import { books } from "@/app/data/libros";

// No se toma de los encabezados porque se pueden falsificar.
const SITE_URL = (process.env.NEXT_PUBLIC_URL || "https://www.gaudenciorodriguez.com").replace(/\/+$/, "");

export async function POST(req: Request) {
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecretKey) {
    console.error("STRIPE_SECRET_KEY no está configurada");
    return NextResponse.json(
      { error: "El servicio de pago no está disponible en este momento." },
      { status: 503 }
    );
  }

  // El navegador solo manda el ID; el precio sale del servidor.
  let id: unknown;
  try {
    ({ id } = await req.json());
  } catch {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  const book = books.find((b) => b.id === id);
  if (!book) {
    return NextResponse.json({ error: "Producto no encontrado." }, { status: 400 });
  }

  // Se crea aquí para que el build no necesite la llave.
  // Workers requiere el cliente HTTP con fetch.
  const stripe = new Stripe(stripeSecretKey, {
    apiVersion: "2026-02-25.clover",
    httpClient: Stripe.createFetchHttpClient(),
  });

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "mxn",
            product_data: {
              name: book.title,
              images: [`${SITE_URL}${book.image}`],
            },
            unit_amount: Math.round(book.price * 100),
          },
          quantity: 1,
        },
      ],
      automatic_tax: { enabled: true },
      billing_address_collection: "required",
      mode: "payment",
      success_url: `${SITE_URL}/success`,
      cancel_url: `${SITE_URL}/libros`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error desconocido";
    console.error("Error detectado en Stripe API:", message);
    return NextResponse.json(
      { error: "No se pudo generar el enlace de pago." },
      { status: 500 }
    );
  }
}
