// "Convert a custom catalog" (Angular tab), "After", verbatim. `z`, `Airport` and `Arrow` are never
// imported or defined on the page (FINDINGS.md). The `@ts-expect-error` lines are HARNESS only: they
// keep `ng serve` compiling the other routes of this app; at runtime this route still throws.
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/angular/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      // @ts-expect-error HARNESS: TS2304 Cannot find name 'Airport' (doc defect)
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      // @ts-expect-error HARNESS: TS2304 Cannot find name 'z' (doc defect)
      props: z.object({ code: z.string(), city: z.string() }),
    },
    // @ts-expect-error HARNESS: TS2304 Cannot find name 'Arrow' (doc defect)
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
