import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { getGalleryItems } from "@/lib/data";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Hospital & Facilities Gallery | BBT Healthcare, Hebbagodi",
  description:
    "View photographs of BBT Healthcare in Hebbagodi, Bengaluru including our Premium OPD lounge, Tertiary-Monitored Day Care bays, Minor OT suite, and Blood Lab & ECG diagnostic facility.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const items = await getGalleryItems();

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title: "Facility Gallery — BBT Healthcare, Hebbagodi",
          description:
            "Explore clinical spaces, OPD lounges, day-care bays, Minor OT, and diagnostic suites at BBT Healthcare, Hebbagodi.",
          path: "/gallery",
        })}
      />

      <section className="border-b border-slate-200/80 bg-brand-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Gallery", path: "/gallery" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-500">
              Visual Tour
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">
              Facility &amp; Clinical Environment Gallery
            </h1>
            <p className="mt-4 text-base text-brand-100/85 sm:text-lg">
              Step inside our calm Premium OPD, Day Care monitoring bays, Minor
              OT, and diagnostic workstations designed for patient reassurance.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <GalleryGrid items={items} />
        </div>
      </section>
    </>
  );
}
