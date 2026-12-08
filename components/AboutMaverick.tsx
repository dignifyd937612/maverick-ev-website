import Link from "next/link";
import FadeInUp from "@/components/FadeInUp";

const values = ["Vision", "Capability", "Execution", "Partnership"];

export default function AboutMaverick() {
  return (
    <section id="about-maverick" className="w-full bg-white py-[100px] max-[1024px]:py-[50px] max-[767px]:py-[20px]">
      <div className="mx-auto w-full max-w-[1300px] px-[10px]">
        <p className="mb-5 flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-[#6A9A1E] uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-[#94C744] before:content-[''] max-[767px]:mb-[15px] max-[767px]:text-[11px]">
          About Maverick
        </p>
        <FadeInUp delay={0.1}>
        <h2 className="m-0 max-w-[1100px] font-heading text-[60px] font-semibold leading-[65px] text-[#0A0C07] max-[1024px]:text-[40px] max-[1024px]:leading-[45px] max-[767px]:text-[25px] max-[767px]:leading-[30px]">
          An EV technology and infrastructure <span className="text-[#94C744]">company, built for what comes next.</span>
        </h2>
        </FadeInUp>
        <div className="mt-[50px] grid grid-cols-4 max-[1024px]:grid-cols-2 max-[767px]:mt-5 max-[767px]:grid-cols-1">
          {values.map((value, index) => (
            <article key={value} className="m-[10px] border-t-2 border-[#A1A1AA] p-[10px] pr-[10px] pl-0 transition-colors duration-300 hover:border-[#94C744] max-[767px]:mx-0">
              <span className="mb-5 block font-body text-[16px] font-semibold text-[#6A9A1E]">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="m-0 font-heading text-[22px] font-semibold leading-[1.1] text-[#0A0C07] uppercase">{value}</h3>
            </article>
          ))}
        </div>
        <Link href="/about-us/" className="mt-5 ml-[10px] inline-flex min-h-[48px] items-center justify-center gap-[18px] rounded-full bg-[#0A0C07] px-[30px] py-4 font-body text-[16px] font-normal leading-none text-white transition-colors hover:bg-[#6A9A1E] max-[767px]:ml-0">
          Know Maverick <span>→</span>
        </Link>
      </div>
    </section>
  );
}