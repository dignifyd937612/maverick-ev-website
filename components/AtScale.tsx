const infrastructureItems = Array.from({ length: 5 }, () => "EV CHARGING INFRASTRUCTURE");
const fleetItems = Array.from({ length: 5 }, () => "FLEET MANAGEMENT");

function Ticker({ items, outlined = false, reverse = false }: { items: string[]; outlined?: boolean; reverse?: boolean }) {
  return (
    <div className="overflow-hidden py-[18px]">
      <div className={`flex w-max items-center ${reverse ? "animate-scale-scroll [animation-direction:reverse]" : "animate-scale-scroll"}`} aria-hidden="true">
        {[...items, ...items].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className={outlined
              ? "mx-[30px] shrink-0 font-heading text-[clamp(80px,10vw,180px)] font-bold leading-[0.9] whitespace-nowrap text-transparent uppercase [-webkit-text-stroke:1px_#FFFFFF26]"
              : "mx-[30px] shrink-0 font-heading text-[clamp(80px,10vw,180px)] font-bold leading-[0.9] whitespace-nowrap text-[#EAF2D8] uppercase"}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function AtScale() {
  return (
    <section id="at-scale" className="w-full overflow-hidden bg-black py-[80px] max-[767px]:py-[35px]">
      <div className="mx-auto w-full max-w-[1300px] px-[10px]">
        <p className="mb-[35px] text-center font-body text-[12px] font-semibold tracking-[2.5px] text-[#94C744] uppercase max-[767px]:mb-5 max-[767px]:text-[10px]">
          What We Build — At Scale
        </p>
        <Ticker items={infrastructureItems} />
        <Ticker items={fleetItems} outlined reverse />
        <div className="mt-[25px] flex items-center justify-center gap-8 font-body text-[12px] font-semibold tracking-[2px] text-[#A1A1AA] uppercase max-[767px]:gap-4 max-[767px]:text-[9px]">
          <span>01 — Infrastructure</span>
          <span className="text-[#94C744]">•</span>
          <span>02 — Technology</span>
        </div>
      </div>
    </section>
  );
}