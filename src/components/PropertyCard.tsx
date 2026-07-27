import Image from "next/image";
import type { Property } from "@/lib/supabase";

const statusLabel: Record<string, string> = {
  available: "متاح",
  reserved: "محجوز",
  sold: "مباع",
};

function formatPrice(price: number | null) {
  if (!price) return "السعر عند التواصل";
  return `${price.toLocaleString("ar-SA")} ريال`;
}

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-white transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={
            property.main_image_url ||
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800&auto=format&fit=crop"
          }
          alt={property.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        {property.status && (
          <span className="absolute right-4 top-4 rounded-full bg-[var(--ink)]/85 px-3 py-1 text-xs font-medium text-[var(--gold-soft)]">
            {statusLabel[property.status] || property.status}
          </span>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-[var(--text)]">
          {property.title}
        </h3>

        <p className="mt-1 text-sm text-[var(--text-muted)]">
          {[property.district, property.city].filter(Boolean).join(" · ")}
        </p>

        <div className="mt-4 flex items-center gap-4 text-sm text-[var(--text-muted)]">
          {property.bedrooms != null && <span>{property.bedrooms} غرف</span>}
          {property.bathrooms != null && (
            <span>{property.bathrooms} حمامات</span>
          )}
          {property.area != null && <span>{property.area} م²</span>}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-4">
          <span className="font-display text-base font-semibold text-[var(--gold)]">
            {formatPrice(property.price)}
          </span>
          {property.purpose && (
            <span className="text-xs text-[var(--text-muted)]">
              {property.purpose === "sale" ? "للبيع" : "للإيجار"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
