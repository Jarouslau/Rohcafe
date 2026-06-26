export function Story() {
  return (
    <section id="onas" className="section-pad bg-bg">
      <div className="site-grid items-start">
        <div className="col-span-4 border-t-2 border-primary pt-6 md:col-span-4 lg:col-span-5">
          <p className="label">Istropolis</p>
          <h2 className="mt-5 text-[48px] font-bold uppercase leading-none tracking-[0.04em] text-text sm:text-[64px]">
            PRÍBEH
          </h2>
          <div className="mt-10 max-w-[520px] space-y-3 text-[18px] leading-relaxed tracking-[0.01em] text-text">
            <p>ROH stojí pri mieste, kde Bratislava poznala Istropolis.</p>
            <p>Z pôvodných materiálov ostal dotyk kameňa, betónu a pamäte.</p>
            <p>Na rohu Vajnorskej je dnes menší rytmus: šálka, pohár, stôl.</p>
            <p>Kaviareň cez deň, bar večer, miesto pre susedstvo.</p>
            <p>Bez veľkých gest. Len dobrá káva, lokálne pivo a víno.</p>
          </div>
        </div>

        <div className="col-span-4 grid grid-cols-4 gap-4 md:col-span-4 lg:col-span-7 lg:grid-cols-7 lg:gap-6">
          <div className="col-span-4 h-[420px] overflow-hidden lg:col-span-4 lg:h-[560px]">
            <img
              src="/assets/roh-photo-arch-1.png"
              alt="Modernistická architektúra pri Istropolise"
              className="image-depth h-full w-full object-cover"
            />
          </div>
          <div className="col-span-2 h-[260px] overflow-hidden lg:col-span-3 lg:mt-16 lg:h-[320px]">
            <img
              src="/assets/roh-photo-arch-2.png"
              alt="Mramorový architektonický detail"
              className="image-depth h-full w-full object-cover"
            />
          </div>
          <div className="col-span-2 h-[260px] overflow-hidden lg:col-span-3 lg:h-[320px]">
            <img
              src="/assets/roh-photo-arch-3.png"
              alt="Betónový detail so svetlom"
              className="image-depth h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
