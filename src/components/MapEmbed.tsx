export default function MapEmbed({
  query,
  mapsUrl,
  label,
}: {
  query: string;
  mapsUrl?: string | null;
  label?: string;
}) {
  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    query
  )}&output=embed`;

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--line)]">
      <iframe
        src={embedSrc}
        className="h-72 w-full border-0"
        loading="lazy"
        title={label || "الموقع على الخريطة"}
      />
      {mapsUrl && (
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 border-t border-[var(--line)] bg-[var(--bone)] py-3 text-sm font-medium text-[var(--slate)] transition hover:text-[var(--gold)]"
        >
          فتح في خرائط جوجل
        </a>
      )}
    </div>
  );
}
