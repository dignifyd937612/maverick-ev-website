import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import MarketingPageIntro from "@/components/MarketingPageIntro";

const pillars = [
  { number: "01", title: "Vision", text: "Electric mobility only scales when the infrastructure behind it does. Maverick EV exists to build that backbone — the charging networks, technology and operating models the ecosystem runs on." },
  { number: "02", title: "Capability", text: "Hardware and software under one roof. EV charging infrastructure, fleet management technology, custom development, R&D, custom SDKs and white-label possibilities." },
  { number: "03", title: "Execution", text: "End-to-end delivery through flexible operating models — COCO, FOFO and EOFO — so organisations can participate in EV infrastructure in the way that fits them." },
  { number: "04", title: "Partnership", text: "We work with corporates, fleet operators, government organisations, hardware partners and software partners. The ecosystem gets built together, or not at all." },
];

const marqueeItems = ["HARDWARE", "SOFTWARE", "PARTNERSHIP", "SCALE", "PRECISION", "EV INFRASTRUCTURE", "FLEET MANAGEMENT"];

export default function AboutUsPage() {
  return (
    <>
      <Header />
      <main className="bg-maverick-dark">
        <MarketingPageIntro eyebrow="Partnerships" title="An EV technology company, built for what comes next." />
        <section className="bg-[#0F0F11] px-[10px] py-[100px] text-white max-[1024px]:py-[50px] max-[767px]:py-[20px]">
          <div className="mx-auto grid w-full max-w-[1300px] grid-cols-2 gap-x-[30px] max-[767px]:grid-cols-1">
            {pillars.map((item) => (
              <article key={item.number} className="border-t border-[#A1A1AA45] py-[25px] pr-[10px] pb-[30px]">
                <span className="font-body text-[16px] font-semibold text-maverick-primary">{item.number}</span>
                <h2 className="mt-5 mb-3 font-heading text-[25px] font-semibold leading-[1.15] text-white uppercase">{item.title}</h2>
                <p className="m-0 font-body text-[15px] leading-[1.6] text-maverick-accent">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-[30px] w-full max-w-[1300px]">
            <div className="flex flex-wrap items-center gap-[15px]">
              <a href="/contact/" className="inline-flex min-h-12 items-center justify-center gap-[18px] rounded-full bg-maverick-secondary px-[30px] py-4 font-body text-[16px] leading-none text-white transition-colors hover:bg-maverick-green-dark">
                Start a Conversation <span>→</span>
              </a>
            </div>
          </div>
        </section>
        <section className="overflow-hidden border-y border-white/20 bg-[#0F0F11] py-5">
          <div className="flex w-max animate-scale-scroll" aria-hidden="true">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span key={`${item}-${index}`} className="shrink-0 whitespace-nowrap font-heading text-[36px] font-bold text-white/20 after:mx-8 after:text-[20px] after:text-maverick-primary after:content-['•'] max-[767px]:text-[25px]">{item}</span>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
