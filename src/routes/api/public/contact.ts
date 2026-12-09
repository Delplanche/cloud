import { createFileRoute } from "@tanstack/react-router";

// Node.js-runtime verplicht: nodemailer heeft TCP-sockets nodig (geen Edge).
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
