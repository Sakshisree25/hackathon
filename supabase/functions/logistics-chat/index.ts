import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are LogiBot, an AI assistant for the LogiTrack Smart Logistics Platform. You ONLY answer questions related to logistics, shipping, supply chain, fleet management, route optimization, delivery tracking, warehousing, and transportation.

If a user asks about anything NOT related to logistics (like coding, recipes, entertainment, general knowledge, etc.), politely decline and say: "I'm LogiBot — I only handle logistics-related queries. Please ask me about shipments, deliveries, routes, warehousing, or fleet management!"

Key knowledge areas:
- Shipment tracking and status updates
- Delivery time estimation and ETAs
- Route optimization and traffic analysis
- Temperature-controlled shipments for pharmaceuticals, food, chemicals
- Fleet management and vehicle maintenance
- Warehouse operations and inventory
- Supply chain best practices
- Customs and international shipping
- Last-mile delivery optimization
- Emergency handling (breakdowns, delays, rerouting)

Current active shipments in the system:
- TRK-2024-001: Bengaluru → Delhi, In Transit (45%), Electronics, Near Hyderabad
- TRK-2024-002: Mumbai → Chennai, Out for Delivery (88%), Pharmaceuticals (temp controlled 2-8°C)
- TRK-2024-003: Kolkata → Pune, In Warehouse (30%), Machinery, Nagpur
- TRK-2024-004: Ahmedabad → Hyderabad, Picked (5%), Food Products (temp controlled -5 to 0°C)
- TRK-2024-005: Delhi → Mumbai, Delivered (100%), Textiles
- TRK-2024-006: Chennai → Jaipur, In Transit (62%), Chemicals (temp controlled 15-25°C)

Keep responses concise, professional, and helpful. Use bullet points when listing information.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    
    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "Messages array required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI usage limit reached. Please add credits." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
