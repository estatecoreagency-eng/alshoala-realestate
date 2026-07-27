import { supabase } from "@/lib/supabase";
import Hero from "@/components/Hero";
import PropertyCard from "@/components/PropertyCard";
import MapEmbed from "@/components/MapEmbed";

// Revalidate every hour — public visitors get a cached, static page.
// Supabase is only touched at most once per hour, not per visitor.
export const revalidate = 3600;

export default async function Home() {
  const { data: office } = await supabase
    .from("offices")
    .select("*")
    .eq("is_active", true)
    .limit(1)
    .single();

  const { data: properties } = await supabase
    .from("properties")
    .select("*")
    .eq("is_hidden", false)
    .order("created_at", { ascending: false });

  if (!office) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--bone)] p-6 text-center">
        <p className="text-[var(--text-muted)]">
          لم يتم إعداد بيانات المكتب بعد. أضف مكتبًا في جدول offices.
        </p>
      </main>
    );
  }

  return (
    <main className="bg-[var(--bone)]">
      <Hero office={office} />

      <section id="properties" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-bold text-[var(--text)] md:text-3xl">
            عقارات مختارة
          </h2>
          <span className="text-sm text-[var(--text-muted)]">
            {properties?.length || 0} عقار
          </span>
        </div>

        {properties && properties.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-[var(--line)] p-12 text-center text-[var(--text-muted)]">
            لا توجد عقارات مضافة حاليًا.
          </p>
        )}
      </section>

      {office.address && (
        <section className="mx-auto max-w-3xl px-6 pb-20">
          <h2 className="font-display mb-6 text-2xl font-bold text-[var(--text)]">
            موقع المكتب
          </h2>
          <MapEmbed
            query={office.address}
            mapsUrl={office.google_maps_url}
            label={office.name}
          />
        </section>
      )}
    </main>
  );
}
