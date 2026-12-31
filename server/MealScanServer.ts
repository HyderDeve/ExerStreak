const DEFAULT_ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";
const DEFAULT_MODEL = "qwen/qwen3-vl-8b-instruct";
const MAX_IMAGE_LENGTH = 6_000_000;

const PROMPT = `Analyze the meal in this photo. Estimate its visible ingredients and nutrition for one typical serving.
Return only a JSON object with exactly these fields:
{
  "name": "short meal name",
  "description": "brief visible ingredients",
  "serving": "estimated amount, for example 1 bowl (about 350 g)",
  "kcal": 0,
  "protein": 0,
  "carbs": 0,
  "fat": 0,
  "fiber": 0,
  "sugars": 0,
  "sodium": 0,
  "saturatedFat": 0
}
Calories are kcal. Protein, carbs, fat, fiber, sugars and saturatedFat are grams. Sodium is milligrams.
Use numeric values, not strings. Use 0 for unknown nutrients. If the image does not show recognizable food, return an empty name.`;

const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const respond = (body: unknown, status = 200) => Response.json(body, { status, headers });

const text = (value: unknown, maxLength: number) => (typeof value === "string" ? value.trim().slice(0, maxLength) : "");
const nutrient = (value: unknown, maximum: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? Math.min(parsed, maximum) : 0;
};

const parseResult = (content: string): MealScanResult => {
  const cleaned = content.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  const value = JSON.parse(cleaned);
  const result = {
    name: text(value.name, 120),
    description: text(value.description, 240),
    serving: text(value.serving, 100) || "1 serving",
    kcal: nutrient(value.kcal, 10_000),
    protein: nutrient(value.protein, 1_000),
    carbs: nutrient(value.carbs, 1_000),
    fat: nutrient(value.fat, 1_000),
    fiber: nutrient(value.fiber, 300),
    sugars: nutrient(value.sugars, 1_000),
    sodium: nutrient(value.sodium, 30_000),
    saturatedFat: nutrient(value.saturatedFat, 500),
  };
  if (!result.name) throw new Error("No recognizable food was found. Try a clearer photo of the whole plate.");
  return result;
};

const analyze = async (request: Request) => {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 8_000_000) return respond({ error: "The photo is too large." }, 413);

  let image: unknown;
  try {
    image = (await request.json()).image;
  } catch {
    return respond({ error: "Send a JSON body containing an image." }, 400);
  }
  if (typeof image !== "string" || !/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=\r\n]+$/.test(image)) {
    return respond({ error: "The image must be a JPEG, PNG or WebP base64 data URL." }, 400);
  }
  if (image.length > MAX_IMAGE_LENGTH) return respond({ error: "The photo is too large. Try a smaller image." }, 413);

  const endpoint = process.env.MEAL_SCAN_API_URL ?? DEFAULT_ENDPOINT;
  const model = process.env.MEAL_SCAN_MODEL ?? DEFAULT_MODEL;
  const apiKey = process.env.OPENROUTER_API_KEY ?? process.env.MEAL_SCAN_API_KEY;
  if (endpoint.includes("openrouter.ai") && !apiKey) {
    return respond({ error: "Meal scanning is not configured. Add OPENROUTER_API_KEY to the proxy server." }, 503);
  }

  try {
    const providerResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: "You are a careful nutrition estimator. Follow the requested JSON schema exactly." },
          {
            role: "user",
            content: [
              { type: "text", text: PROMPT },
              { type: "image_url", image_url: { url: image } },
            ],
          },
        ],
        temperature: 0.1,
        max_tokens: 700,
        response_format: { type: "json_object" },
      }),
      signal: AbortSignal.timeout(55_000),
    });
    const payload = await providerResponse.json();
    if (!providerResponse.ok) {
      console.error(`Meal model returned ${providerResponse.status}:`, payload?.error?.message ?? "Unknown provider error");
      return respond({ error: "The vision model is unavailable right now. Please try again." }, 502);
    }
    const content = payload?.choices?.[0]?.message?.content;
    if (typeof content !== "string") return respond({ error: "The vision model returned an empty response." }, 502);
    return respond(parseResult(content));
  } catch (error) {
    console.error("Meal analysis failed:", error instanceof Error ? error.message : "Unknown error");
    const message = error instanceof Error && error.message.startsWith("No recognizable food")
      ? error.message
      : "The meal could not be analyzed. Check the proxy server and try again.";
    return respond({ error: message }, 422);
  }
};

Bun.serve({
  hostname: "0.0.0.0",
  port: Number(process.env.PORT ?? 3000),
  fetch(request) {
    const path = new URL(request.url).pathname;
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (path === "/health") return respond({ ok: true, model: process.env.MEAL_SCAN_MODEL ?? DEFAULT_MODEL });
    if (path !== "/api/analyze-meal") return respond({ error: "Not found." }, 404);
    if (request.method !== "POST") return respond({ error: "Method not allowed." }, 405);
    return analyze(request);
  },
});

console.log(`Meal scan proxy listening on port ${Number(process.env.PORT ?? 3000)}`);
