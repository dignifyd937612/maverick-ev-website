import FadeInUp from "@/components/FadeInUp";
const capabilities = [
  {
    title: "Hardware",
    items: ["01 — EV Infrastructure", "02 — Hardware Capabilities", "03 — R&D"],
  },
  {
    title: "Software",
    items: ["01 — Software Capabilities", "02 — Custom Development", "03 — Custom SDK", "04 — White-Label Possibilities"],
  },
];

export default function HardwareMeetsSoftware() {
  return (
    <section
      id="hardware-meets-software"
      className="relative w-full bg-[#0A0C07] bg-[url('/images/section-pattern.webp')] bg-center bg-repeat bg-[length:38%_auto]"
    >
      <div className="bg-[#0F0F11DB] px-[10px] py-[100px] max-[1024px]:py-[50px] max-[767px]:py-[20px]">
        <div className="mx-auto w-full max-w-[1300px]">
          <div className="max-w-[900px]">
            <p className="mb-5 flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-[#94C744] uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-[#94C744] before:content-[''] max-[767px]:mb-[15px] max-[767px]:text-[11px]">
              Capability
            </p>

            <FadeInUp delay={0.1}>
            <h2 className="m-0 font-heading text-[60px] font-semibold leading-[65px] text-white max-[1024px]:text-[40px] max-[1024px]:leading-[45px] max-[767px]:text-[25px] max-[767px]:leading-[30px]">
              Hardware Meets <span className="text-[#94C744]">Software</span>
            </h2>
            </FadeInUp>

            <p className="mt-5 mb-0 font-body text-[16px] font-normal leading-[1.5] text-[#A1A1AA] max-[767px]:text-[14px] max-[767px]:leading-[1.6]">
              Maverick operates across both physical infrastructure and technology — one team connecting the hardware on the ground with the software that runs it.
            </p>
          </div>

          <div className="mt-[50px] grid grid-cols-2 gap-5 max-[767px]:mt-[25px] max-[767px]:grid-cols-1">
            {capabilities.map((group) => (
              <div
                key={group.title}
                className="min-w-0 border border-[#A1A1AA45] bg-[#12160B] p-[40px] max-[767px]:p-5"
              >
                <h3 className="mb-[25px] font-heading text-[30px] font-semibold leading-[1.1] text-white max-[767px]:text-[25px]">
                  {group.title}
                </h3>

                <ul className="m-0 flex list-none flex-col gap-0 p-0">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-t border-[#A1A1AA2E] py-[18px] font-body text-[16px] font-normal leading-[1.5] text-[#A1A1AA]"
                    >
                      <span className="text-[#94C744]">{item.slice(0, 2)}</span>
                      {item.slice(2)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}