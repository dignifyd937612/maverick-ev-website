import Link from "next/link";
import FadeInUp from "@/components/FadeInUp";

const partnershipTypes = [
  { number: "01", title: "Software Partnerships", text: "For technology and software collaboration." },
  { number: "02", title: "Hardware Partnerships", text: "For hardware and infrastructure collaboration." },
  { number: "03", title: "Business / Franchise", text: "Participate through the COCO, FOFO or EOFO operating models." },
];

export default function PartnershipCallout() {
  return (
    <section
      id="partnerships-callout"
      className="w-full bg-[#12160B] bg-[url('/images/section-pattern.webp')] bg-center bg-repeat bg-[length:38%_auto]"
    >
      <div className="bg-[rgba(18,22,11,0.8)] px-[10px] py-[100px] max-[1024px]:py-[50px] max-[767px]:py-[20px]">
        <div className="mx-auto w-full max-w-[1300px]">
          <p className="mb-5 flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-[#94C744] uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-[#94C744] before:content-[''] max-[767px]:mb-[15px] max-[767px]:text-[11px]">
            Corporate + Government
          </p>

          <FadeInUp delay={0.1}>
          <h2 className="m-0 max-w-[850px] font-heading text-[60px] font-semibold leading-[1.08] text-white max-[1024px]:text-[40px] max-[1024px]:leading-[45px] max-[767px]:text-[25px] max-[767px]:leading-[30px]">
            Let&apos;s Build the
            <br />
            <span className="text-[#94C744]">EV Ecosystem Together..</span>
          </h2>
          </FadeInUp>

          <div className="mt-[50px] grid grid-cols-3 gap-4 max-[767px]:mt-[25px] max-[767px]:grid-cols-1">
            {partnershipTypes.map((item) => (
              <article key={item.number} className="min-h-[180px] border border-[#A1A1AA45] bg-[#0A0C0766] p-[25px] max-[767px]:min-h-0 max-[767px]:p-5">
                <span className="font-body text-[16px] font-semibold text-[#94C744]">{item.number}</span>
                <h3 className="mt-5 mb-[10px] font-heading text-[22px] font-semibold leading-[1.15] text-white">{item.title}</h3>
                <p className="m-0 font-body text-[16px] leading-[1.5] text-[#A1A1AA]">{item.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-[25px] flex flex-wrap gap-3">
            <Link href="/contact/" className="inline-flex min-h-[48px] items-center justify-center gap-[18px] rounded-full bg-[#94C744] px-[30px] py-4 font-body text-[16px] leading-none text-[#0A0C07] transition-colors hover:bg-white">
              Partner With Us <span>→</span>
            </Link>
            <Link href="/contact/" className="inline-flex min-h-[48px] items-center justify-center gap-[18px] rounded-full border border-[#A1A1AA69] px-[30px] py-4 font-body text-[16px] leading-none text-white transition-colors hover:border-[#94C744] hover:text-[#94C744]">
              Request a Demo <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}