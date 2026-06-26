import { galleryImages } from "@/data/site";

export function Gallery() {
  return (
    <section className="relative min-h-[760px] overflow-hidden bg-bg py-16 sm:min-h-[920px] lg:min-h-[980px]">
      <div className="relative mx-auto h-[720px] w-[min(100%-24px,1280px)] sm:h-[880px] lg:h-[940px]">
        {galleryImages.map((image) => (
          <div key={image.src} className={image.className}>
            <img src={image.src} alt={image.alt} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
