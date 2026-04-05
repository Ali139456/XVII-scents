import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { createServerSupabase } from "@/lib/supabase/server";
import type { CartLine, PaymentMethod } from "@/types";

const bodySchema = z.object({
  customerName: z.string().min(2),
  email: z
    .union([z.string().email(), z.literal("")])
    .optional(),
  phone: z.string().min(7),
  address: z.string().min(5),
  city: z.string().min(2),
  paymentMethod: z.enum(["easypaisa", "cod"]),
  promoCode: z.string().optional(),
  lines: z.array(
    z.object({
      product: z.object({
        id: z.string(),
        name: z.string(),
        price: z.number(),
        slug: z.string(),
      }),
      quantity: z.number().min(1),
    }),
  ),
  subtotal: z.number(),
  discount: z.number(),
  total: z.number(),
});

function buildEmailHtml(
  d: z.infer<typeof bodySchema>,
  items: CartLine[],
  orderId: string | null,
) {
  const linesHtml = items
    .map(
      (l) =>
        `<tr><td>${l.product.name}</td><td>${l.quantity}</td><td>Rs.${l.product.price * l.quantity}</td></tr>`,
    )
    .join("");

  const codNote =
    d.paymentMethod === "cod"
      ? "<p><strong>COD:</strong> 10% advance via EasyPaisa is required before dispatch. Our team will contact you with payment details.</p>"
      : "";

  return `
        <h1>Thank you, ${d.customerName}</h1>
        <p>Your order ${orderId ? `#${orderId}` : ""} is received.</p>
        <table border="1" cellpadding="8"><thead><tr><th>Item</th><th>Qty</th><th>Line</th></tr></thead><tbody>${linesHtml}</tbody></table>
        <p>Subtotal: Rs.${d.subtotal}</p>
        <p>Discount: Rs.${d.discount}</p>
        <p><strong>Total: Rs.${d.total}</strong></p>
        <p>Payment: ${d.paymentMethod === "cod" ? "Cash on Delivery" : "EasyPaisa"}</p>
        ${codNote}
        <p>Shipping to: ${d.address}, ${d.city}</p>
      `;
}

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const d = parsed.data;
    const items = d.lines as CartLine[];

    const supabase = createServerSupabase();
    let orderId: string | null = null;

    if (supabase) {
      const { data, error } = await supabase
        .from("orders")
        .insert({
          customer_name: d.customerName,
          phone: d.phone,
          address: d.address,
          city: d.city,
          payment_method: d.paymentMethod as PaymentMethod,
          subtotal: d.subtotal,
          discount: d.discount,
          total: d.total,
          promo_code: d.promoCode ?? null,
          status: "pending",
          items_json: items,
          customer_email: d.email || null,
        })
        .select("id")
        .single();

      if (!error && data?.id) orderId = data.id;
    }

    const resendKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM ?? "XVII Scents <onboarding@resend.dev>";
    const adminEmail = process.env.ADMIN_ORDER_EMAIL;
    const html = buildEmailHtml(d, items, orderId);

    if (resendKey) {
      const resend = new Resend(resendKey);

      const customerEmail = d.email?.trim();
      if (customerEmail) {
        await resend.emails.send({
          from,
          to: customerEmail,
          subject: "Your XVII Scents order confirmation",
          html,
        });
      }

      if (adminEmail) {
        await resend.emails.send({
          from,
          to: adminEmail,
          subject: `New order ${orderId ?? ""} — ${d.customerName}`,
          html: `<h2>New order</h2>${html}`,
        });
      }
    }

    return NextResponse.json({ ok: true, orderId });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
