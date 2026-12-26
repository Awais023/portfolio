import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { createServiceClient } from "@/lib/supabase/service";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  // Honeypot filled in: pretend success, store nothing
  if (result.data.website) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, subject, message } = result.data;
  const { error } = await createServiceClient()
    .from("contact_messages")
    .insert({ name, email, subject, message });

  if (error) {
    console.error("Contact insert failed:", error.message);
    return NextResponse.json(
      { error: "Could not save message" },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
