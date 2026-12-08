/**
 * The Catalogs page's other Angular snippets. They name things the page never defines
 * (`Hero`, `cartUI`, `fs`) or are type errors on purpose ("Type your components"), so they cannot
 * run in the app; each is kept here verbatim inside a comment for the IDE tab.
 *
 * --- Type your components ---
 * import type { GenerativeUIComponentInputs } from "@copilotkit/angular/generative-ui";
 *
 * type ProductCardInputs = GenerativeUIComponentInputs<typeof shopUI, "ProductCard">;
 *
 * export class ProductCard {
 *   readonly price = input.required<ProductCardInputs["price"]>(); // number
 *   readonly color = input<ProductCardInputs["color"]>(); // type error: not a prop of ProductCard
 * }
 *
 * --- Combine catalogs ---
 * import { createGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";
 *
 * export const appUI = createGenerativeUI({
 *   id: "acme/app@1",
 *   extends: [standardUI, cartUI],
 *   components: { Hero: { component: Hero, props: z.object({ title: z.string() }) } },
 * });
 *
 * --- Export the catalog for other A2UI tools --- (run live in page.ts, with `shopUI` for `appUI`)
 * import { exportA2UICatalog } from "@copilotkit/angular/generative-ui";
 *
 * const catalog = exportA2UICatalog(appUI, { title: "Acme app" });
 * fs.writeFileSync("acme-catalog.json", JSON.stringify(catalog, null, 2));
 */
export {};
