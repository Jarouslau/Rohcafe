import { cafeInfo } from "@/data/site";

export function CTA() {
  return (
    <section id="kontakt" className="section-pad bg-bg">
      <div className="site-grid">
        <div className="col-span-4 border-y-2 border-primary py-16 text-center md:col-span-8 lg:col-span-12 lg:py-20">
          <h2 className="mx-auto max-w-[760px] text-[56px] font-bold uppercase leading-[0.94] tracking-[0.04em] text-primary sm:text-[64px]">
            Príď na kávu
          </h2>
          <p className="mx-auto mt-8 max-w-[560px] text-[20px] font-bold leading-snug tracking-[0.02em] text-text sm:text-[28px]">
            {cafeInfo.addressFull}
          </p>
          <p className="mt-3 text-[15px] font-bold uppercase tracking-[0.05em] text-muted">
            {cafeInfo.hoursFull}
          </p>
          <a
            href="#ponuka"
            className="focus-ring mt-10 inline-flex border-2 border-primary px-8 py-4 text-[13px] font-bold uppercase tracking-[0.05em] text-primary hover:opacity-70"
          >
            ZOBRAZIŤ MENU
          </a>
        </div>
      </div>
    </section>
  );
}
