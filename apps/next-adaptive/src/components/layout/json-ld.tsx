type JsonLdProps = {
  /** A schema.org object */
  data: Record<string, unknown>;
};

/**
 * Structured data for search engines. `<` is escaped so the content cannot close the script tag
 * (https://nextjs.org/docs/app/guides/json-ld).
 */
export const JsonLd = ({ data }: JsonLdProps) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
  />
);
