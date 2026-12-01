import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import MarketingPageIntro from "@/components/MarketingPageIntro";

const steps = [
  { number: "01", title: "Engage", text: "We start with your goals — sites, fleets, constraints and the role you want to play in the EV ecosystem." },
  { number: "02", title: "Design", text: "Hardware, software and operating model are shaped into one solution architecture around your business." },
  { number: "03", title: "Deploy", text: "Charging infrastructure and fleet technology rolled out with precision — built to scale from day one." },
  { number: "04", title: "Operate", text: "Run under the model that fits — COCO, FOFO or EOFO — with technology keeping operations visible and in control." },
];

export default function HowWeWorkPage() {
  return (
    <>
      <Header />
      <main className="bg-maverick-dark">
        <MarketingPageIntro eyebrow="Process" title="How We Work." description="A clear path from first conversation to operating EV infrastructure." />
        <section className="bg-[#12160B] bg-[linear-gradient(#12160BD1,#12160BD1),url('/images/section-pattern.webp')] bg-center bg-repeat bg-[length:auto,38%_auto] px-[10px] py-[100px] text-white max-[1024px]:py-[50px] max-[767px]:py-[20px]">
          <div className="mx-auto w-full max-w-[1300px]">
            <div className="max-w-[760px]">
              <p className="mb-[20px] flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-maverick-primary uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-maverick-primary before:content-[''] max-[767px]:mb-[15px] max-[767px]:text-[11px]">
                01 — Infrastructure
              </p>
              <h2 className="m-0 font-heading text-[50px] font-semibold leading-[1.1] text-white max-[767px]:text-[30px]">
                EV Charging <span className="text-maverick-primary">Infrastructure</span>
              </h2>
              <p className="my-5 font-body text-[16px] leading-[1.6] text-maverick-accent">
                A complete EV charging infrastructure offering — delivered through operating models that fit how your organisation wants to own and run the business.
              </p>
            </div>
            <div className="my-[60px] mb-[35px] grid grid-cols-4 border-t border-[#A1A1AA45] max-[1024px]:grid-cols-2 max-[1024px]:gap-y-5 max-[767px]:my-[30px] max-[767px]:grid-cols-1">
              {steps.map((step, index) => (
                <article key={step.number} className={`border-r border-[#A1A1AA45] py-[25px] pr-5 pb-5 max-[767px]:border-r-0 max-[767px]:border-b max-[767px]:px-0 max-[767px]:py-5 ${index === 0 ? "pl-0" : "pl-5 max-[767px]:pl-0"} ${index === steps.length - 1 ? "border-r-0 max-[767px]:border-b-0" : ""}`}>
                  <span className="font-body text-[16px] font-semibold text-maverick-primary">{step.number}</span>
                  <h3 className="mt-5 mb-3 font-heading text-[30px] font-semibold text-white">{step.title}</h3>
                  <p className="m-0 font-body text-[15px] leading-[1.6] text-maverick-accent">{step.text}</p>
                </article>
              ))}
            </div>
            <a href="/contact/" className="inline-flex min-h-12 items-center justify-center gap-[18px] rounded-full bg-maverick-primary px-[30px] py-4 font-body text-[16px] leading-none text-maverick-secondary transition-colors hover:bg-white">
              Start the Conversation <span>→</span>
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
