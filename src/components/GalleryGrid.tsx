"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { GalleryItem } from "@/types/hospital";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((item) => item.category)))],
    [items]
  );

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filtered = useMemo(
    () =>
      selectedCategory === "All"
        ? items
        : items.filter((item) => item.category === selectedCategory),
    [items, selectedCategory]
  );

  return (
    <div>
      {/* Category Pills */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              selectedCategory === cat
                ? "bg-brand-900 text-white"
                : "border border-slate-200 bg-white text-ink-700 hover:border-brand-700 hover:text-brand-900"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveItem(item)}
            className="clinical-card group overflow-hidden rounded-2xl text-left"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-mist">
              <Image
                src={item.image_url}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <span className="inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-800">
                {item.category}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-ink-950">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-ink-600">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ink-950/75 text-white transition hover:bg-ink-950"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/9] w-full bg-slate-950">
              <Image
                src={activeItem.image_url}
                alt={activeItem.title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-800">
                {activeItem.category}
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-ink-950">
                {activeItem.title}
              </h3>
              <p className="mt-1 text-sm text-ink-600">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
