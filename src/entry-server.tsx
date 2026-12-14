import { renderToString } from "react-dom/server";
import App from "./App";

/**
 * Renders the whole page to static HTML at build time, so crawlers and
 * visitors that do not run JavaScript still get the title, the copy, the
 * halls, the FAQ and the contact details in the first response.
 *
 * The client hydrates this markup, so nothing is thrown away or re-rendered.
 */
export function render(): string {
  return renderToString(<App />);
}
