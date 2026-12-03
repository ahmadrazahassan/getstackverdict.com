/** Renders the inline markdown used in guide list items: **bold** only (everything else is plain text). */
export function InlineMd({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-ink-900">
            {p}
          </strong>
        ) : (
          p
        ),
      )}
    </>
  );
}
