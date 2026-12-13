import { createFileRoute } from "@tanstack/react-router";

// Vercel: draai deze route op de Node.js-runtime.
export const runtime = "nodejs";

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleContactRequest } = await import("@/lib/contact-intake.server");
        return handleContactRequest(request);
      },
    },
  },
});
