"use client";

import { useMemo, useState } from "react";
import { brandIllustrations, menuCategories, specials } from "@/data/site";
import { MenuRow } from "@/components/MenuRow";

export function Menu() {
  const [activeKey, setActiveKey] = useState(menuCategories[0].key);
  const activeCategory = useMemo(
    () =>
      menuCategories.find((category) => category.key === activeKey) ??
      menuCategories[0],
    [activeKey]
  );

  return (
    <section id="ponuka" className="section-pad bg-bg">
      <div className="site-grid">
        <div className="col-span-4 border-t-2 border-primary pt-6 md:col-span-2 lg:col-span-3">
          <p className="label">Ponuka</p>
          <div className="mt-10 flex flex-row flex-wrap gap-2 md:flex-col md:gap-0">
            {menuCategories.map((category) => {
              const isActive = category.key === activeCategory.key;

              return (
                <button
                  key={category.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveKey(category.key)}
                  className={`focus-ring border-2 px-4 py-3 text-left text-[13px] font-bold uppercase tracking-[0.05em] hover:opacity-70 md:border-x-0 md:border-b-0 md:px-0 md:py-4 ${
                    isActive
                      ? "border-primary text-primary"
                      : "border-text text-text md:border-primary"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="col-span-4 border-t-2 border-primary pt-6 md:col-span-4 lg:col-span-5">
          <p className="label">{activeCategory.eyebrow}</p>
          <div className="mt-5 flex items-end justify-between gap-6">
            <h2 className="text-[48px] font-bold uppercase leading-none tracking-[0.04em] text-text sm:text-[64px]">
              {activeCategory.label}
            </h2>
            <span className="hidden text-[12px] font-bold uppercase tracking-[0.05em] text-primary sm:block">
              €
            </span>
          </div>
          {activeCategory.note ? (
            <p className="mt-4 max-w-[420px] text-[16px] leading-snug text-muted">
              {activeCategory.note}
            </p>
          ) : null}
          <ul className="mt-8">
            {activeCategory.items.map((item) => (
              <MenuRow
                key={`${activeCategory.key}-${item.name}-${item.measure ?? ""}`}
                item={item}
              />
            ))}
          </ul>
        </div>

        <aside className="col-span-4 border-t-2 border-primary pt-6 md:col-span-2 lg:col-span-4">
          <p className="label">Sezónne / špeciály</p>
          <div className="mt-6 aspect-[4/3] overflow-hidden">
            <img
              src="/assets/roh-photo-espresso.png"
              alt="Espresso v šálke na bare"
              className="image-depth h-full w-full object-cover"
            />
          </div>
          <ul className="mt-8">
            {specials.map((item) => (
              <MenuRow key={`special-${item.name}`} item={item} />
            ))}
          </ul>
        </aside>

        <div className="col-span-4 mt-10 border-t-2 border-primary pt-8 md:col-span-8 lg:col-span-12">
          <div className="brand-object-strip" aria-label="ROH ilustrácie kávy">
            {brandIllustrations.map((item) => (
              <img
                key={item.src}
                src={item.src}
                alt={item.alt}
                className={item.className}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
