import { createServerFn } from "@tanstack/react-start";
import { infraRequestSchema, makeTicket } from "./submissions.server";

export const submitInfraRequest = createServerFn({ method: "POST" })
  .validator((data: unknown) => infraRequestSchema.parse(data))
  .handler(async ({ data }) => {
    const ticket = makeTicket();
    // Honeypot ingevuld: bots krijgen een plausibel antwoord, zonder notificatie.
    if (data.company) return { ticket, queue: 1 };

    const { deliverInfraRequest } = await import("@/services/mailService");
    const { newRequestId } = await import("./mail-log.server");
    await deliverInfraRequest(data, ticket, { requestId: newRequestId() });

    return { ticket, queue: 1 };
  });
