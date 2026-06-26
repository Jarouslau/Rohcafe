import { cafeInfo } from "@/data/site";

export function CTA() {
  return (
    <section id="kontakt" className="section-pad bg-bg">
      <div className="site-grid">
        <div className="relative col-span-4 overflow-hidden border-y-2 border-primary py-16 text-center md:col-span-8 lg:col-span-12 lg:py-24">
          <img
            src="/assets/roh-illustration-kanvica-tight.png"
            alt=""
            aria-hidden="true"
            className="cta-object cta-object-pot"
          />
          <img
            src="/assets/roh-illustration-kelimok-tight.png"
            alt=""
            aria-hidden="true"
            className="cta-object cta-object-takeaway"
          />
          <p className="label">ROH Bratislava</p>
          <h2 className="mx-auto mt-6 max-w-[760px] text-[56px] font-bold uppercase leading-[0.94] tracking-[0.04em] text-primary sm:text-[64px]">
            PRÍĎ NA KÁVU
          </h2>
          <p className="mx-auto mt-8 max-w-[520px] text-[20px] font-bold leading-snug tracking-[0.02em] text-text sm:text-[28px]">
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
