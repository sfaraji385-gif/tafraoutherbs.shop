import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nom, telephone, ville } = body;

    if (!nom || !telephone || !ville) {
      return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
    }

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
    if (!scriptUrl) {
      console.error("GOOGLE_SCRIPT_URL is not set");
      return NextResponse.json(
        { error: "Configuration manquante" },
        { status: 500 }
      );
    }

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nom, telephone, ville }),
      redirect: "follow",
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("Google Script error:", text);
      throw new Error("Erreur Google Script");
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("API Error:", err.message);
    return NextResponse.json(
      { error: err.message || "Erreur serveur interne" },
      { status: 500 }
    );
  }
}
