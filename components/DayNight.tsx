export function DayNight() {
  return (
    <section className="section-pad bg-bg">
      <div className="site-grid">
        <article className="col-span-4 border-t-2 border-primary pt-6 md:col-span-4 lg:col-span-6">
          <p className="label">08:00-16:00</p>
          <h2 className="mt-5 text-[48px] font-bold uppercase leading-none tracking-[0.04em] text-text sm:text-[64px]">
            DAY
          </h2>
          <p className="mt-6 max-w-[420px] text-[18px] leading-relaxed text-text">
            Káva, svetlo, pokoj. Ranný filter, espresso pri bare, stôl pri okne.
          </p>
          <div className="mt-10 aspect-[5/4] overflow-hidden">
            <img
              src="/assets/roh-photo-day.png"
              alt="Denný stôl s kávou pri okne"
              className="image-depth h-full w-full object-cover"
            />
          </div>
        </article>

        <article className="col-span-4 border-t-2 border-primary pt-6 md:col-span-4 lg:col-span-6">
          <p className="label">16:00-22:00</p>
          <h2 className="mt-5 text-[48px] font-bold uppercase leading-none tracking-[0.04em] text-text sm:text-[64px]">
            NIGHT
          </h2>
          <p className="mt-6 max-w-[420px] text-[18px] leading-relaxed text-text">
            Víno, pivo, teplé svetlo. Barový večer bez hluku navyše.
          </p>
          <div className="mt-10 aspect-[5/4] overflow-hidden">
            <img
              src="/assets/roh-photo-night.png"
              alt="Večerný bar s vínom a pivom"
              className="image-depth h-full w-full object-cover"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
