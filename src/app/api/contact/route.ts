import { NextRequest, NextResponse } from "next/server";
import { generateId, mutateDb } from "@/lib/db";
import { contactMessageSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = contactMessageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please complete all required fields" },
        { status: 400 }
      );
    }

    const entry = await mutateDb((db) => {
      const message = {
        id: generateId("msg"),
        name: parsed.data.name,
        email: parsed.data.email || "",
        subject: parsed.data.subject,
        message: parsed.data.message,
        status: "unread" as const,
        createdAt: new Date().toISOString(),
      };
      db.messages.unshift(message);
      return message;
    });

    return NextResponse.json({ id: entry.id, message: "Message received" }, { status: 201 });
  } catch (err) {
    console.error("Contact POST error:", err);
    return NextResponse.json({ error: "Could not send message" }, { status: 500 });
  }
}
