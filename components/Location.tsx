import { cafeInfo } from "@/data/site";

export function Location() {
  return (
    <section id="info" className="section-pad bg-bg">
      <div className="site-grid items-stretch">
        <div className="col-span-4 flex min-h-[520px] flex-col border-t-2 border-primary pt-8 md:col-span-4 lg:col-span-5">
          <div>
            <h2 className="text-[48px] font-bold uppercase leading-[0.95] tracking-[0.04em] text-text sm:text-[64px]">
              Kaviareň pri Istropolise
            </h2>
          </div>

          <div className="mt-12 flex flex-1 items-center pb-2 lg:mt-8">
            <div className="w-full space-y-8 border-l-2 border-primary pl-6 sm:pl-8">
              <div>
                <p className="max-w-[420px] text-[30px] font-bold leading-[1.08] tracking-[0.02em] text-text sm:text-[36px]">
                  {cafeInfo.addressFull}
                </p>
              </div>

              <div>
                <p className="text-[30px] font-bold leading-[1.08] tracking-[0.02em] text-text sm:text-[36px]">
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
