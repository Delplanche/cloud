/**
 * Lichtgewicht statusendpoint voor de UI-statusbalk en externe uptime-monitors.
 *
 *   GET /api/public/health -> 200 { status: "operational", ... }
 *                          -> 503 { status: "degraded", ... }
 *
 * Controleert de verbinding met de Brevo-API en de kChat-webhookconfiguratie.
 * Geeft nooit credentials of PII vrij. De sleutel `smtp` in het antwoord blijft
 * zo heten voor bestaande uptime-monitors.
 */

import { createFileRoute } from "@tanstack/react-router";

// Vercel: draai deze route op de Node.js-runtime.
export const runtime = "nodejs";

type CheckResult = {
  ok: boolean;
  configured: boolean;
  detail?: string | undefined;
};

export const Route = createFileRoute("/api/public/health")({
  server: {
    handlers: {
      GET: async () => {
        const startedAt = Date.now();

        const { checkMailTransport } = await import("@/services/mailService");
        const { checkChatWebhook } = await import("@/services/chatService");
        const { inspectEnv } = await import("@/lib/env.server");

        const smtpRaw = await checkMailTransport();
        const chatRaw = checkChatWebhook();
        const env = inspectEnv();

        const smtp: CheckResult = {
          ok: smtpRaw.ok,
          configured: smtpRaw.configured,
          detail: smtpRaw.configured
            ? smtpRaw.ok
              ? "brevo api"
              : (smtpRaw.errorMessage ?? "brevo_error")
            : "not_configured",
        };

        const chat: CheckResult = {
          ok: chatRaw.ok,
          configured: chatRaw.configured,
          detail: chatRaw.reason,
        };

        const healthy = smtp.ok && chat.ok && env.ok;

        return Response.json(
          {
            status: healthy ? "operational" : "degraded",
            checkedAt: new Date().toISOString(),
            latencyMs: Math.max(1, Date.now() - startedAt),
            checks: { smtp, chat, env: { ok: env.ok, missing: env.missing.map((i) => i.name) } },
          },
          {
            status: healthy ? 200 : 503,
            headers: { "Cache-Control": "no-store" },
          },
        );
      },
    },
  },
});
