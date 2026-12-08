// "Drop components", verbatim (shared code block). Not given to the provider: the page's
// app.config.ts takes one `ui`, and this route shows the override above.
import { createGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED: not shown

export const appUI = createGenerativeUI({
  id: "acme/app@1",
  extends: [standardUI.omit(["Map", "Video", "HtmlView"])],
  components: {},
});

/*
 * "Add your own components" (Angular tab), verbatim; `ProductCard` and `productSchema` are not
 * defined on this page (see the Catalogs route), so it is kept as a comment:
 *
 * import { createGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";
 *
 * export const appUI = createGenerativeUI({
 *   id: "acme/app@1",
 *   extends: [standardUI],
 *   components: {
 *     ProductCard: { component: ProductCard, props: productSchema },
 *   },
 * });
 */
