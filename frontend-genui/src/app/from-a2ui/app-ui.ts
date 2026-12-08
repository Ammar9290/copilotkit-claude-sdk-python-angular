// "Convert a custom catalog" (Angular tab), "After", verbatim apart from the ADDED imports. The page
// uses `z`, `Airport` and `Arrow` without importing or defining them: Airport and Arrow are the reader's
// existing renderers ("Your renderers stay as they are"), so they are harness stand-ins (renderers.ts).
import { z } from "zod"; // ADDED: not imported on the page
import { Airport, Arrow } from "./renderers"; // ADDED: stand-ins for the reader's existing renderers
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/angular/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});

/*
 * "Before" (Angular tab), verbatim, for reference (the app this page migrates from):
 *
 * import { createAngularCatalog, DynamicStringSchema } from "@copilotkit/angular/a2ui";
 *
 * const definitions = {
 *   Airport: {
 *     props: z.object({ code: DynamicStringSchema, city: DynamicStringSchema }),
 *   },
 *   Arrow: { props: z.object({}) },
 * };
 * const renderers = { Airport, Arrow };
 * export const myCatalog = createAngularCatalog(definitions, renderers, {
 *   catalogId: "acme/flights",
 *   includeBasicCatalog: true,
 * });
 */
