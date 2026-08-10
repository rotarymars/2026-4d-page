/**
 * A script that must run while the browser parses the HTML, before the first paint.
 *
 * On the server it renders as a real script tag; on the client it renders as
 * `text/plain` so React does not warn about script tags it can never execute
 * (scripts inserted via DOM updates never run). `suppressHydrationWarning`
 * covers the resulting type mismatch.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
