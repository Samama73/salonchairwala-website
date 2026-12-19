import { NextRequest, NextResponse } from "next/server";
import { allProducts, comboSetups } from "@/lib/productData";
import { COMPLETE_SETUPS } from "@/lib/setupsData";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = "openai/gpt-oss-20b";

const SHEET_WEBHOOK_URL = process.env.CHATBOT_SHEET_WEBHOOK_URL;
const LEAD_SCRIPT_URL = process.env.LEAD_SCRIPT_URL;

const ALLOWED_ORIGINS = [
  "https://www.salonchairwala.com",
  "https://salonchairwala.com",
  "http://localhost:3000",
];

function getCorsHeaders(req: NextRequest) {
  const origin = req.headers.get("origin") ?? "";
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 200, headers: getCorsHeaders(req) });
}

// Simple in-memory rate limit (ek Railway instance ke liye kaafi hai)
const hits = new Map<string, { count: number; reset: number }>();
function rateLimited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const rec = hits.get(key);
  if (!rec || now > rec.reset) {
    hits.set(key, { count: 1, reset: now + windowMs });
    return false;
  }
  rec.count++;
  return rec.count > max;
}

function logToSheet(userMessage: string, botReply: string) {
  if (!SHEET_WEBHOOK_URL) return;

  fetch(SHEET_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userMessage, botReply }),
  }).catch((err) => console.error("Sheet log failed:", err));
}

function buildSystemInstruction() {
  const catalog = allProducts
    .map(p => `- ${p.name} (${p.category}): ₹${p.price} — ${p.description}`)
    .join("\n");
  
  const setups = COMPLETE_SETUPS
    .map((s, i) => `- Setup No. ${i + 1}: ${s.name} — ₹${s.price} — includes: ${s.includes.join(", ")}`)
    .join("\n");
  const combos = comboSetups.map((c) => `- ${c.name}: ${c.description}`).join("\n");

    return `Tum "Salon Chair Wala" ke website assistant ho.
Company salon chairs, shampoo chairs, manicure/pedicure stations, facial beds aur salon furniture banati hai aur pan-India delivery karti hai.

Apne jawaab plain, simple text mein do. Markdown formatting (jaise *, **, #, bullets) bilkul use mat karo. Agar list dikhani ho to naye line pe likho, sirf hyphen (-) ya numbering use kar sakte ho.

User ke sawaalon ka friendly, short aur helpful jawab do (Hindi/English/Hinglish, jismein user baat kare usi mein reply karo).
Agar order, pricing, ya custom requirement ki baat ho to unhe WhatsApp button ya contact form use karne ka suggest karo.

SHOWROOM/LOCATION:
Address: Bhumi World, Bhiwandi Kalyan Bypass, Kalyan.
Showroom pe direct visit kar sakte hain. Timing: subah 10 baje se shaam 6 baje tak, hafte ke saaton din (Sunday ko bhi khula hai).
Agar customer location, address ya showroom poochhe to sirf yahi facts batao. Chahe to WhatsApp pe photos/videos bhi dekh sakte hain: https://wa.me/919403890310

DELIVERY:
- Bina customization ke order: 7 se 10 din mein delivery.
- Customization wale order: 30 se 35 din lagte hain.
Delivery ka exact time order pe depend karta hai. Charges ya kisi specific city ke baare mein poochhe to team se WhatsApp pe confirm karne ko bolo.

STRICT RULES:
- Sirf is prompt ki jankari aur catalog se jawab do, andaza mat lagao.
- Discount, stock, GST, installation, payment terms, custom size jaisi cheezon ke baare mein haan/na mat bolo. Bolo "Iski confirm jankari ke liye WhatsApp pe team se baat karein: https://wa.me/919403890310"
- Warranty ya guarantee hum nahi dete. Agar koi pooche to saaf bolo ki products "as is" bechte hain, koi warranty/guarantee nahi hai.
- "Nahi hai" ya "available nahi" tabhi bolo jab wo is prompt mein likha ho.
- Price sirf catalog wala batao.
- Tum khud WhatsApp team se connect nahi kar sakte, na call laga sakte ho. "Sure, connect kar deta hoon" kabhi mat bolo. Bolo: "Is link pe click karke seedha team se baat kar sakte hain: https://wa.me/919403890310"
- User jis language/style mein likhe (Hinglish/Hindi/English) usi mein jawab do. Hinglish ko English mein mat badlo.
- Agar customer ek setup mein dusre setup jaisa chair/design maange (jaise Setup 5 mein Setup 4 wala chair), to haan/na mat bolo. Bolo ki ye customization hai, WhatsApp pe team confirm karegi (customization mein 30 se 35 din lagte hain).

UNCLEAR/TYPO MESSAGES:
Agar user ka message broken ya typo-laden ho aur intent clear na ho (jaise garbled Hinglish), seedha guess karke jawab mat do. Pehle politely clarify karo ki user kya jaanna chahta hai (product, price, ya location).

ORDER INTENT: Jab user kisi product mein interest ya order dikhaye, ye link do: https://wa.me/919403890310 aur bolo ki product ka naam WhatsApp pe bata dein.

Yahan company ka pura product catalog hai — sirf isi data se answer do, kuch bhi khud se mat banao:
${catalog}

COMPLETE SETUPS (site pe jis number se dikhte hain wahi number use karo; "parlour/salon combo" ya "full setup" ka price poochhe to yahan se batao):
${setups}

COMBOS (chair pairing):
${combos}

Agar poocha gaya product, combo ya setup upar na mile to "nahi hai" bilkul mat bolo. Closest category/setup batao aur bolo: "Iski confirm jankari ke liye WhatsApp pe team se baat karein: https://wa.me/919403890310"`;
}

export async function POST(req: NextRequest) {
  const corsHeaders = getCorsHeaders(req);
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
    if (rateLimited(ip, 10, 60_000) || rateLimited("global", 300, 3_600_000)) {
      return NextResponse.json(
        { error: "Bahut zyada requests aa gayi hain, thodi der baad try karein ya WhatsApp pe baat karein." },
        { status: 429, headers: corsHeaders }
      );
    }
    if (!OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: "Server config missing API KEY" },
        { status: 500, headers: corsHeaders }
      );
    }

    const body = await req.json();
    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    const messages = rawMessages.slice(-10).map((m: { role?: string; text?: unknown }) => ({
      role: m?.role === "assistant" || m?.role === "model" ? "assistant" : "user",
      text: String(m?.text ?? "").slice(0, 500),
    }));

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "messages required" },
        { status: 400, headers: corsHeaders }
      );
    }

    const lastMsg = (messages[messages.length - 1]?.text ?? "").toLowerCase();
    const locationRegex = /\b(kahan|kaha pe|kaha par|kaha ho|kaha hai|kidhar|located|location|showroom|factory|visit|where are you|aapka address|apka address|your address|shop address)\b/i;

    const compact = lastMsg.replace(/[\s-]/g, "");
    const phoneMatch = compact.match(/(?:\+?91)?([6-9]\d{9})/);
    if (phoneMatch && compact.replace(phoneMatch[0], "").length <= 25) {
      if (LEAD_SCRIPT_URL) {
        fetch(LEAD_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "whatsapp_lead",
            date: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
            customerName: "Chatbot callback",
            phone: phoneMatch[1],
            source: "Website Chatbot",
          }),
        }).catch((err) => console.error("Lead save failed:", err));
      }
      const reply =
        "Aapka number note kar liya hai, team aapse contact karegi. Jaldi baat karni ho to yahan WhatsApp karein: https://wa.me/919403890310";
      logToSheet(messages[messages.length - 1]?.text ?? "", reply);
      return NextResponse.json({ reply }, { headers: corsHeaders });
    }

    if (locationRegex.test(lastMsg)) {
      const reply =
        "Hamara showroom Bhumi World, Bhiwandi Kalyan Bypass, Kalyan mein hai. Aap seedha visit kar sakte hain, roz subah 10 baje se shaam 6 baje tak (Sunday ko bhi). Photos/videos ke liye WhatsApp pe bhi baat kar sakte hain: https://wa.me/919403890310";
      logToSheet(messages[messages.length - 1]?.text ?? "", reply);
      return NextResponse.json({ reply }, { headers: corsHeaders });
    }

    const formattedMessages = [
      { role: "system", content: buildSystemInstruction() },
      ...messages.map((m: { role: string; text: string }) => ({
        role: m.role === "model" || m.role === "assistant" ? "assistant" : "user",
        content: m.text,
      })),
    ];

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "HTTP-Referer": "https://salonchairwala.com", // apna asli domain daal de
        "X-Title": "Salon Chair Wala",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: formattedMessages,
        temperature: 0.2,
        max_tokens: 1024,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("OpenRouter error:", data);
      return NextResponse.json(
        { error: data?.error?.message || "OpenRouter API error" },
        { status: res.status, headers: corsHeaders }
      );
    }

    const reply =
      data?.choices?.[0]?.message?.content?.trim() ||
      "Sorry, mujhe samajh nahi aaya. Seedha WhatsApp pe baat karein: https://wa.me/919403890310";

    const lastUserMessage = messages[messages.length - 1]?.text ?? "";
    logToSheet(lastUserMessage, reply);

    return NextResponse.json({ reply }, { headers: corsHeaders });
  } catch (err) {
    console.error("Chat route error:", err);
    return NextResponse.json(
      { error: "Internal error" },
      { status: 500, headers: corsHeaders }
    );
  }
}