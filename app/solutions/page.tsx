import Image from "next/image";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import MarketingPageIntro from "@/components/MarketingPageIntro";

export default function SolutionsPage() {
  return (
    <>
      <Header />
      <main className="bg-maverick-dark">
        <MarketingPageIntro
          eyebrow="Solutions"
          title="What We Build"
          description="Two solution pillars — EV charging infrastructure and fleet management — built to work together across hardware, software and operations."
        />
        <section id="infrastructure" className="bg-[#0F0F11] px-[10px] py-[100px] text-white max-[1024px]:py-[50px] max-[767px]:py-[20px]">
          <div className="mx-auto grid w-full max-w-[1300px] grid-cols-2 items-center gap-10 max-[767px]:grid-cols-1 max-[767px]:gap-5">
            <div className="min-w-0 p-[10px]">
              <Image className="block h-auto w-full object-cover" src="/images/charging-infrastructure.png" alt="EV charging infrastructure" width={1600} height={1064} />
            </div>
            <div className="p-[10px]">
              <p className="mb-[20px] flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-maverick-primary uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-maverick-primary before:content-[''] max-[767px]:mb-[15px] max-[767px]:text-[11px]">01 — Infrastructure</p>
              <h2 className="m-0 font-heading text-[50px] font-semibold leading-[1.1] text-white max-[767px]:text-[30px]">EV Charging <span className="text-maverick-primary">Infrastructure</span></h2>
              <p className="my-5 font-body text-[16px] leading-[1.6] text-maverick-accent">A complete EV charging infrastructure offering — delivered through operating models that fit how your organisation wants to own and run the business.</p>
              <div className="my-[25px] flex flex-wrap gap-[10px]">
                {['COCO', 'FOFO', 'EOFO'].map((tag) => <span key={tag} className="border border-[#A1A1AA45] px-4 py-3 font-body text-[13px] font-semibold tracking-[1px] text-white">{tag}</span>)}
              </div>
              <a href="/contact/" className="inline-flex min-h-12 items-center justify-center gap-[18px] rounded-full bg-maverick-primary px-[30px] py-4 font-body text-[16px] leading-none text-maverick-secondary transition-colors hover:bg-white">Discuss Your Project <span>→</span></a>
            </div>
          </div>
        </section>
        <section id="fleet-management" className="bg-[#12160B] bg-[linear-gradient(#12160BD1,#12160BD1),url('/images/section-pattern.webp')] bg-center bg-repeat bg-[length:auto,38%_auto] px-[10px] py-[100px] text-white max-[1024px]:py-[50px] max-[767px]:py-[20px]">
          <div className="mx-auto grid w-full max-w-[1300px] grid-cols-2 items-center gap-10 max-[767px]:grid-cols-1 max-[767px]:gap-5">
            <div className="p-[10px]">
              <p className="mb-[20px] flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-maverick-primary uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-maverick-primary before:content-[''] max-[767px]:mb-[15px] max-[767px]:text-[11px]">02 — Technology</p>
              <h2 className="m-0 font-heading text-[50px] font-semibold leading-[1.1] text-white max-[767px]:text-[30px]">Fleet <span className="text-maverick-primary">Management</span></h2>
              <p className="my-5 font-body text-[16px] leading-[1.6] text-maverick-accent">Fleet management technology for EV operations — helping businesses manage and operate their electric fleets through one technology layer.</p>
              <div className="my-[25px] flex flex-wrap gap-[10px]">
                {['Fleet Overview', 'Vehicle Status', 'Charging Activity', 'Operational Data'].map((tag) => <span key={tag} className="border border-[#A1A1AA45] px-4 py-3 font-body text-[13px] font-semibold tracking-[1px] text-white">{tag}</span>)}
              </div>
              <a href="/contact/" className="inline-flex min-h-12 items-center justify-center gap-[18px] rounded-full bg-maverick-primary px-[30px] py-4 font-body text-[16px] leading-none text-maverick-secondary transition-colors hover:bg-white">Request a Demo <span>→</span></a>
            </div>
            <div className="min-w-0 p-[10px]">
              <Image className="block h-auto w-full object-cover" src="/images/fleet-dashboard.jpg" alt="Fleet management dashboard" width={742} height={502} />
            </div>
          </div>
        </section>
        <section className="bg-maverick-primary px-[10px] py-[60px] text-maverick-secondary max-[767px]:py-[30px]">
          <div className="mx-auto flex w-full max-w-[1300px] items-center justify-between gap-[25px] max-[767px]:items-start max-[767px]:flex-col">
            <span className="font-body text-[16px]">02</span>
            <h2 className="m-0 font-heading text-[35px] font-semibold max-[767px]:text-[25px]">Not sure where to start?</h2>
            <a href="/contact/" className="font-body text-[16px] font-semibold text-maverick-secondary">Get a Quote <span>→</span></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
