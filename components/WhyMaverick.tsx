import FadeInUp from "@/components/FadeInUp";
const reasons = [
  { number: "01", title: "End-to-End EV Infrastructure", text: "From hardware to operations — one integrated infrastructure offering." },
  { number: "02", title: "Hardware + Software Capability", text: "Physical infrastructure and the technology layer, built to work together." },
  { number: "03", title: "Custom Development", text: "From hardware to operations — one integrated infrastructure offering." },
  { number: "04", title: "Flexible Business Models", text: "COCO, FOFO and EOFO operating models that fit how you want to participate." },
  { number: "05", title: "Corporate & Government", text: "Structured engagement for enterprises, fleet operators and public-sector tenders." },
  { number: "06", title: "Technology Partnerships", text: "Hardware and software collaboration across the EV ecosystem." },
];

export default function WhyMaverick() {
  return (
    <section id="why-maverick" className="w-full bg-[#0F0F11] py-[100px] max-[1024px]:py-[50px] max-[767px]:py-[20px]">
      <div className="mx-auto w-full max-w-[1300px] px-[10px]">
        <div className="grid grid-cols-[60%_40%] items-end gap-5 max-[1024px]:grid-cols-2 max-[767px]:grid-cols-1">
          <div>
            <p className="mb-5 flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-[#94C744] uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-[#94C744] before:content-[''] max-[767px]:mb-[15px] max-[767px]:text-[11px]">
              Why Maverick
            </p>
            <FadeInUp delay={0.1}>
            <h2 className="m-0 font-heading text-[60px] font-semibold leading-[65px] text-white max-[1024px]:text-[40px] max-[1024px]:leading-[45px] max-[767px]:text-[25px] max-[767px]:leading-[30px]">
              Built Different. <span className="text-[#94C744]">Built Complete.</span>
            </h2>
            </FadeInUp>
          </div>
          <p className="m-0 p-[10px] font-body text-[16px] font-normal leading-[1.5] text-[#A1A1AA] max-[767px]:text-[14px] max-[767px]:leading-[1.6]">
            The capability to take an EV project from idea to operating infrastructure.
          </p>
        </div>

        <div className="mt-[50px] grid grid-cols-3 border-t border-l border-[#A1A1AA2E] max-[1024px]:grid-cols-2 max-[767px]:mt-[25px] max-[767px]:grid-cols-1">
          {reasons.map((item) => (
            <article key={item.number} className="min-h-[220px] border-r border-b border-[#A1A1AA2E] p-[30px] max-[767px]:min-h-0 max-[767px]:p-5">
              <span className="font-body text-[16px] font-semibold text-[#94C744]">{item.number}</span>
              <h3 className="mt-5 mb-3 font-heading text-[22px] font-semibold leading-[1.15] text-white uppercase">{item.title}</h3>
              <p className="m-0 font-body text-[16px] leading-[1.5] text-[#A1A1AA]">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}