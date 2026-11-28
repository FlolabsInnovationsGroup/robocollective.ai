/** Renders a schema.org JSON-LD block. Server-safe, renders nothing visible. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Emit the six-character JSON escape (backslash, u003c) so a "<" in the data cannot close the script tag.
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
