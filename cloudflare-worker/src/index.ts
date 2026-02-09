import { SYSTEM_PROMPT } from "./knowledge-base";

interface Env {
  ANTHROPIC_API_KEY: string;
  RATE_LIMITER: RateLimit;
}

interface RateLimit {
  limit: (options: { key: string }) => Promise<{ success: boolean }>;
}

interface ChatRequest {
  messages: Array<{ role: "user" | "assistant"; content: string }>;
}

const ALLOWED_ORIGINS = [
  "https://pawelsikora.dev",
  "https://www.pawelsikora.dev",
  "http://localhost:3000",
  "http://localhost:3001",
];

function getCorsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("Origin") || "";
  const isAllowed = ALLOWED_ORIGINS.includes(origin);

  return {
    "Access-Control-Allow-Origin": isAllowed ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const corsHeaders = getCorsHeaders(request);

    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    // Only allow POST to /api/chat
    const url = new URL(request.url);
    if (request.method !== "POST" || url.pathname !== "/api/chat") {
      return new Response("Not Found", { status: 404, headers: corsHeaders });
    }

    // Rate limiting (10 requests per 60 seconds per IP)
    if (env.RATE_LIMITER) {
      const clientIP =
        request.headers.get("CF-Connecting-IP") || "unknown";
      try {
        const { success } = await env.RATE_LIMITER.limit({ key: clientIP });
        if (!success) {
          return new Response(
            JSON.stringify({ error: "Rate limit exceeded" }),
            {
              status: 429,
              headers: { ...corsHeaders, "Content-Type": "application/json" },
            }
          );
        }
      } catch {
        // If rate limiter fails, continue without it
      }
    }

    try {
      const body = (await request.json()) as ChatRequest;

      if (
        !body.messages ||
        !Array.isArray(body.messages) ||
        body.messages.length === 0
      ) {
        return new Response(
          JSON.stringify({ error: "Messages array is required" }),
          {
            status: 400,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }

      // Limit conversation history to last 20 messages
      const recentMessages = body.messages.slice(-20);

      // Call Claude API with streaming
      const claudeResponse = await fetch(
        "https://api.anthropic.com/v1/messages",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": env.ANTHROPIC_API_KEY,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify({
            model: "claude-haiku-4-5-20251001",
            max_tokens: 1024,
            system: SYSTEM_PROMPT,
            messages: recentMessages,
            stream: true,
          }),
        }
      );

      if (!claudeResponse.ok) {
        const error = await claudeResponse.text();
        console.error("Claude API error:", error);
        return new Response(
          JSON.stringify({ error: "AI service unavailable" }),
          {
            status: 502,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }

      // Transform Claude's SSE stream into simplified SSE
      const reader = claudeResponse.body?.getReader();
      if (!reader) {
        throw new Error("No response body from Claude");
      }

      const encoder = new TextEncoder();
      const decoder = new TextDecoder();

      const stream = new ReadableStream({
        async start(controller) {
          let buffer = "";

          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) {
                controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                controller.close();
                break;
              }

              buffer += decoder.decode(value, { stream: true });
              const lines = buffer.split("\n");
              buffer = lines.pop() || "";

              for (const line of lines) {
                if (line.startsWith("data: ")) {
                  const data = line.slice(6).trim();
                  if (!data || data === "[DONE]") continue;

                  try {
                    const event = JSON.parse(data);
                    if (
                      event.type === "content_block_delta" &&
                      event.delta?.type === "text_delta" &&
                      event.delta?.text
                    ) {
                      const simplified = JSON.stringify({
                        text: event.delta.text,
                      });
                      controller.enqueue(
                        encoder.encode(`data: ${simplified}\n\n`)
                      );
                    }
                  } catch {
                    // Skip malformed events
                  }
                }
              }
            }
          } catch (err) {
            console.error("Stream error:", err);
            controller.close();
          }
        },
      });

      return new Response(stream, {
        headers: {
          ...corsHeaders,
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      });
    } catch (err) {
      console.error("Worker error:", err);
      return new Response(
        JSON.stringify({ error: "Internal server error" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }
  },
};
