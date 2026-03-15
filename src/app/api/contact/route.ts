import { NextResponse } from "next/server";

import { sendContactEmail } from "@/lib/contact";
import { contactPayloadSchema, type ContactResult } from "@/types/site";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactPayloadSchema.safeParse(body);

    if (!parsed.success) {
      const response: ContactResult = {
        ok: false,
        error: "Invalid payload.",
      };
      return NextResponse.json(response, { status: 400 });
    }

    await sendContactEmail(parsed.data);

    const response: ContactResult = { ok: true };
    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    const response: ContactResult = {
      ok: false,
      error: error instanceof Error ? error.message : "Unexpected error.",
    };

    return NextResponse.json(response, { status: 500 });
  }
}
