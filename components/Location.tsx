import { cafeInfo } from "@/data/site";

export function Location() {
  return (
    <section id="info" className="section-pad bg-bg">
      <div className="site-grid items-stretch">
        <div className="col-span-4 flex min-h-[520px] flex-col border-t-2 border-primary pt-6 md:col-span-4 lg:col-span-5">
          <div>
            <p className="label">Bratislava</p>
            <h2 className="mt-5 text-[48px] font-bold uppercase leading-[0.95] tracking-[0.04em] text-text sm:text-[64px]">
              NA ROHU
            </h2>
          </div>

          <div className="mt-14 flex flex-1 items-center pb-2 sm:mt-16 lg:mt-8">
            <div className="w-full space-y-10 border-l-2 border-primary pl-6 sm:pl-8">
              <div>
                <p className="text-[17px] font-bold uppercase leading-none tracking-[0.06em] text-primary sm:text-[20px]">
                  Adresa
                </p>
                <p className="mt-4 max-w-[420px] text-[30px] font-bold leading-[1.08] tracking-[0.02em] text-text sm:text-[36px]">
                  {cafeInfo.addressFull}
                </p>
              </div>

              <div>
                <p className="text-[17px] font-bold uppercase leading-none tracking-[0.06em] text-primary sm:text-[20px]">
                  Otváracie hodiny
                </p>
                <p className="mt-4 text-[30px] font-bold leading-[1.08] tracking-[0.02em] text-text sm:text-[36px]">
                  {cafeInfo.hoursShort}
                </p>
              </div>

              <a
                href={cafeInfo.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex border-2 border-primary px-6 py-4 text-[13px] font-bold uppercase tracking-[0.05em] text-primary hover:opacity-70"
              >
                OTVORIŤ MAPU
              </a>
            </div>
          </div>
        </div>

        <div className="col-span-4 h-[520px] overflow-hidden md:col-span-4 lg:col-span-7 lg:h-auto">
          <img
            src="/assets/rohbudova.png"
            alt="Exteriér kaviarne ROH na rohu ulice"
            className="image-depth h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
