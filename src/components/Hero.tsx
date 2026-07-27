import Image from "next/image";
import type { Office } from "@/lib/supabase";

export default function Hero({ office }: { office: Office }) {
  return (
    <section className="relative overflow-hidden bg-[var(--ink)] text-[var(--bone)]">
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
        {/* Text column */}
        <div className="relative z-10 order-2 md:order-1">
          <div className="mb-6 flex items-center gap-4">
            <span className="seal shrink-0" aria-hidden />
            <span className="text-sm tracking-wide text-[var(--gold-soft)]">
              {office.name}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.25] text-[var(--bone)] md:text-5xl">
            {office.hero_title || "عقارات مختارة بثقة"}
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--bone)]/80">
            {office.hero_subtitle ||
              "نساعدك تجد العقار المناسب في الوقت المناسب"}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#properties"
              className="rounded-full bg-[var(--gold)] px-7 py-3.5 text-sm font-medium text-[var(--ink)] transition hover:bg-[var(--gold-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
            >
              تصفح العقارات
            </a>
            {office.whatsapp && (
              <a
                href={`https://wa.me/${office.whatsapp.replace(/[^0-9]/g, "")}`}
                className="rounded-full border border-[var(--bone)]/25 px-7 py-3.5 text-sm font-medium text-[var(--bone)] transition hover:border-[var(--gold)] hover:text-[var(--gold-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
              >
                تواصل واتساب
              </a>
            )}
          </div>
        </div>

        {/* Image column */}
        <div className="relative order-1 aspect-[4/5] w-full overflow-hidden rounded-2xl md:order-2 md:aspect-[4/5]">
          <Image
            src={
              office.hero_image_url ||
              "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop"
            }
            alt={office.name}
            fill
            priority
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/40 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}
