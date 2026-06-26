import { cafeInfo, navItems } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-bg pb-10 pt-8">
      <div className="site-grid">
        <div className="col-span-4 flex justify-center border-t-2 border-primary pt-8 md:col-span-8 lg:col-span-12">
          <img src="/brand/rohlogo_upscaled.png" alt="ROH" className="h-auto w-[92px]" />
        </div>

        <div className="col-span-4 border-t border-[color:rgb(28_28_28_/_0.2)] pt-5 md:col-span-2 lg:col-span-3">
          <p className="label">Contact</p>
          <a
            href="https://www.instagram.com/roh.bratislava/"
            target="_blank"
            rel="noreferrer"
            className="mt-4 block text-[16px] font-bold hover:text-primary"
          >
            @roh.bratislava
          </a>
        </div>

        <div className="col-span-4 border-t border-[color:rgb(28_28_28_/_0.2)] pt-5 md:col-span-2 lg:col-span-3">
          <p className="label">Address</p>
          <p className="mt-4 text-[16px] font-bold leading-snug">
            {cafeInfo.addressFull}
          </p>
          <p className="mt-2 text-[14px] font-bold uppercase tracking-[0.05em] text-muted">
            {cafeInfo.hoursShort}
          </p>
        </div>

        <nav className="col-span-4 border-t border-[color:rgb(28_28_28_/_0.2)] pt-5 md:col-span-2 lg:col-span-3">
          <p className="label">Navigation</p>
          <div className="mt-4 flex flex-col gap-2 text-[14px] font-bold uppercase tracking-[0.05em]">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-primary">
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="col-span-4 border-t border-[color:rgb(28_28_28_/_0.2)] pt-5 md:col-span-2 lg:col-span-3">
          <p className="label">Social</p>
          <div className="mt-4 flex flex-col gap-2 text-[14px] font-bold uppercase tracking-[0.05em]">
            <a
              href="https://www.instagram.com/roh.bratislava/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary"
            >
              Instagram
            </a>
            <a
              href={cafeInfo.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary"
            >
              Google Maps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
