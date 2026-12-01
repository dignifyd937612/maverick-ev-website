import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import MarketingPageIntro from "@/components/MarketingPageIntro";

const types = [
  { number: "01", title: "Software Partnerships", text: "For technology and software collaboration — integrations, platforms and custom development across the EV stack." },
  { number: "02", title: "Hardware Partnerships", text: "For hardware and infrastructure collaboration — building the physical layer of the charging ecosystem together." },
  { number: "03", title: "Business / Franchise Partnerships", text: "For organisations that want to participate in EV charging through the available operating models." },
];

const models = [
  { key: "COCO", name: "Company Owned. Company Operated.", text: "Maverick EV owns and operates the charging infrastructure end-to-end — a fully managed model for organisations that want infrastructure delivered, run and maintained for them." },
  { key: "FOFO", name: "Franchise Owned. Franchise Operated.", text: "The franchise partner owns and operates the charging station, built on Maverick EV’s infrastructure, technology and operating framework." },
  { key: "COCO", name: "Entrepreneur Owned. Franchise Operated.", text: "An entrepreneur owns the charging asset while operations run under the franchise model — combining individual ownership with a structured operating system." },
];

export default function PartnershipsPage() {
  return (
    <>
      <Header />
      <main className="bg-maverick-dark">
        <MarketingPageIntro eyebrow="Partnerships" title="Let's Build the EV Ecosystem Together." description="Whether you build hardware, write software or want to operate EV infrastructure — there’s a way to build with Maverick." />
        <section className="bg-[#0F0F11] px-[10px] py-[100px] text-white max-[1024px]:py-[50px] max-[767px]:py-[20px]">
          <div className="mx-auto grid w-full max-w-[1300px] grid-cols-3 border-t border-[#A1A1AA45] max-[767px]:grid-cols-1">
            {types.map((item, index) => (
              <article key={item.number} className={`min-h-[230px] border-r border-[#A1A1AA45] py-[25px] pr-[25px] max-[767px]:min-h-0 max-[767px]:border-r-0 max-[767px]:border-b max-[767px]:py-5 max-[767px]:pr-0 ${index === 0 ? "pl-0" : "pl-[25px] max-[767px]:pl-0"} ${index === types.length - 1 ? "border-r-0 max-[767px]:border-b-0" : ""}`}>
                <span className="font-body text-[16px] font-semibold text-maverick-primary">{item.number}</span>
                <h2 className="mt-5 mb-3 font-heading text-[25px] font-semibold leading-[1.15] text-white uppercase">{item.title}</h2>
                <p className="m-0 font-body text-[15px] leading-[1.6] text-maverick-accent">{item.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="operating-models" className="bg-[#12160B] bg-[linear-gradient(#12160BD1,#12160BD1),url('/images/section-pattern.webp')] bg-center bg-repeat bg-[length:auto,38%_auto] px-[10px] py-[100px] text-white max-[1024px]:py-[50px] max-[767px]:py-[20px]">
          <div className="mx-auto w-full max-w-[1300px]">
            <p className="mb-[20px] flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-maverick-primary uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-maverick-primary before:content-[''] max-[767px]:mb-[15px] max-[767px]:text-[11px]">
              Operating Models
            </p>
            <div className="mt-[35px] grid grid-cols-3 border-t border-[#A1A1AA45] max-[767px]:grid-cols-1">
              {models.map((model, index) => (
                <article key={`${model.key}-${index}`} className={`border-r border-[#A1A1AA45] py-[30px] pr-[25px] pb-[25px] max-[767px]:border-r-0 max-[767px]:border-b max-[767px]:py-5 max-[767px]:pr-0 ${index === 0 ? "pl-0" : "pl-[25px] max-[767px]:pl-0"} ${index === models.length - 1 ? "border-r-0 max-[767px]:border-b-0" : ""}`}>
                  <span className="font-heading text-[42px] font-bold text-maverick-primary">{model.key}</span>
                  <h2 className="mt-5 mb-3 font-heading text-[25px] font-semibold leading-[1.15] text-white uppercase">{model.name}</h2>
                  <p className="m-0 font-body text-[15px] leading-[1.6] text-maverick-accent">{model.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-[30px] flex flex-wrap items-center gap-[15px]">
              <a href="/contact/" className="inline-flex min-h-12 items-center justify-center gap-[18px] rounded-full bg-maverick-primary px-[30px] py-4 font-body text-[16px] leading-none text-maverick-secondary transition-colors hover:bg-white">Partner With Us <span>→</span></a>
              <a href="/contact/" className="inline-flex min-h-12 items-center justify-center gap-[18px] rounded-full border border-[#FFFFFF69] px-[30px] py-4 font-body text-[16px] leading-none text-white transition-colors hover:border-maverick-primary hover:text-maverick-primary">Request a Demo <span>→</span></a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
