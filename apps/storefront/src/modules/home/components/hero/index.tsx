import { Heading } from "@modules/common/components/ui";
import LocalizedClientLink from "@modules/common/components/localized-client-link";
const Hero = () => {
  return (
    <section className="relative overflow-hidden border-b border-stone-200 bg-[#f5f2eb] text-stone-900">
      <div className="absolute -right-20 top-12 h-72 w-72 rounded-full border border-stone-300/70" aria-hidden="true" />
      <div className="absolute right-28 top-24 h-32 w-32 rounded-full bg-amber-200/60 blur-3xl" aria-hidden="true" />
      <div className="content-container relative z-10 flex min-h-[470px] flex-col justify-center py-16 small:min-h-[540px] small:py-20">
        <div className="max-w-3xl">
          <Heading
            level="h1"
            className="max-w-2xl font-serif text-5xl leading-[0.98] tracking-[-0.045em] text-stone-900 small:text-7xl"
          >
            Simple shopping,<br /> good choices.
          </Heading>
          <p className="mt-7 max-w-lg text-base leading-7 text-stone-600 small:text-lg">Clear prices, an easy checkout, and the things you need in one place.</p>
          <LocalizedClientLink href="/store" className="mt-9 inline-flex min-h-12 items-center self-start rounded-full bg-stone-900 px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-stone-700">
            Shop now
          </LocalizedClientLink>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-stone-300/80 pt-5 text-sm text-stone-600 small:mt-16 small:flex-row small:gap-8">
          <span>Clear prices</span>
          <span>Secure checkout</span>
          <span>Delivery available</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
