import { Inngest } from "inngest";
import { sentryMiddleware } from "@inngest/middleware-sentry";

// Sentry.init(...);
export const inngest = new Inngest({
  id: "cursor-mine",
  middleware: [sentryMiddleware()],
});
