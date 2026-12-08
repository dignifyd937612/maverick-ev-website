import Image from "next/image";
import Link from "next/link";
import FadeInUp from "@/components/FadeInUp";

const audiences = [
  { number: "01", title: "Corporate", text: "EV infrastructure and fleet technology for corporate organisations." },
  { number: "02", title: "B2G / Government Tenders", text: "Structured participation in government and public-sector EV programmes." },
  { number: "03", title: "Fleet Operations", text: "Charging and fleet management for operators running electric at scale." },
];

export default function CorporateGovernment() {
  return (
    <section
      id="corporate-government"
      className="relative w-full bg-[#12160B] bg-[url('/images/section-pattern.webp')] bg-center bg-repeat bg-[length:38%_auto]"
    >
      <div className="bg-[rgba(18,22,11,0.8)] px-[10px] py-[100px] max-[1024px]:py-[50px] max-[767px]:py-[20px]">
        <div className="mx-auto grid w-full max-w-[1300px] grid-cols-[1.05fr_0.95fr] items-center gap-[50px] max-[1024px]:gap-7 max-[767px]:grid-cols-1 max-[767px]:gap-6">
          <div className="min-w-0">
            <p className="mb-5 flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-[#94C744] uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-[#94C744] before:content-[''] max-[767px]:mb-[15px] max-[767px]:text-[11px]">
              Corporate + Government
            </p>
            <FadeInUp delay={0.1}>
            <h2 className="m-0 max-w-[850px] font-heading text-[60px] font-semibold leading-[1.08] text-white max-[1024px]:text-[40px] max-[1024px]:leading-[45px] max-[767px]:text-[25px] max-[767px]:leading-[30px]">
              Built for Organisations Ready to <span className="text-[#94C744]">Scale EV Adoption.</span>
            </h2>
            </FadeInUp>

            <div className="mt-[35px] border-t border-[#A1A1AA2E]">
              {audiences.map((item) => (
                <article key={item.number} className="grid grid-cols-[42px_minmax(0,1fr)] gap-3 border-b border-[#A1A1AA2E] py-[18px]">
                  <span className="font-body text-[13px] font-semibold tracking-[1px] text-[#94C744]">{item.number}</span>
                  <div>
                    <h3 className="mb-1 font-heading text-[22px] font-semibold leading-[1.15] text-white max-[767px]:text-[18px]">{item.title}</h3>
                    <p className="m-0 font-body text-[14px] font-normal leading-[1.55] text-[#A1A1AA]">{item.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <Link href="/contact/" className="mt-[25px] inline-flex min-h-[48px] items-center justify-center gap-[18px] rounded-full bg-[#94C744] px-[30px] py-4 font-body text-[16px] font-normal leading-none text-[#0A0C07] transition-colors hover:bg-white">
              Start a Conversation <span>→</span>
            </Link>
          </div>

          <div className="relative min-w-0">
            <Image
              src="/images/city-building.jpg"
              alt="Corporate building illuminated at night"
              width={1600}
              height={1066}
              className="block aspect-[4/3] h-auto w-full border border-[#A1A1AA2E] object-cover"
            />
            <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between border-t border-white/20 bg-[#0A0C07CC] px-5 py-4">
              <span className="font-body text-[10px] font-semibold tracking-[2px] text-white uppercase">Infrastructure for scale</span>
              <span className="h-[7px] w-[7px] rounded-full bg-[#94C744]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}