type MarketingPageIntroProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function MarketingPageIntro({ eyebrow, title, description }: MarketingPageIntroProps) {
  return (
    <section className="relative -mt-[122px] overflow-hidden bg-maverick-secondary bg-[linear-gradient(180deg,#0A0C0759_0%,#0A0C07C4_100%),url('/images/hero-background.webp')] bg-center bg-no-repeat bg-cover px-[10px] pt-[270px] pb-[90px] max-[1024px]:pt-[220px] max-[1024px]:pb-[60px] max-[767px]:pt-[190px] max-[767px]:pb-[45px]">
      <div className="relative z-[1] mx-auto w-full max-w-[1300px]">
        <p className="mb-[20px] flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-maverick-primary uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-maverick-primary before:content-[''] max-[767px]:mb-[15px] max-[767px]:text-[11px]">
          {eyebrow}
        </p>
        <h1 className="m-0 max-w-[1100px] font-heading text-[72px] font-bold leading-[1.05] text-white uppercase max-[1024px]:text-[55px] max-[767px]:text-[32px] max-[767px]:leading-[1.1]">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 mb-0 max-w-[760px] font-body text-[16px] leading-[1.6] text-maverick-accent max-[767px]:text-[14px]">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
