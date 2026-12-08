import Image from "next/image";
import FadeInUp from "@/components/FadeInUp";

export default function FleetManagement() {
  return (
    <section
      id="fleet-management"
      className="relative w-full bg-[#0F0F11] bg-[url('/images/section-pattern.webp')] bg-center bg-repeat bg-[length:38%_auto]"
    >
      <div className="bg-[#12160BC7] px-[10px] py-[100px] max-[1024px]:py-[50px] max-[767px]:py-[20px]">
        <div className="mx-auto grid w-full max-w-[1300px] grid-cols-2 items-center gap-10 max-[1024px]:gap-5 max-[767px]:grid-cols-1 max-[767px]:gap-5">
          <div className="p-[10px]">
            <p className="mb-5 flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-[#94C744] uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-[#94C744] before:content-[''] max-[767px]:mb-[15px] max-[767px]:text-[11px]">
              02 — Fleet Management
            </p>
            <FadeInUp delay={0.1}>
            <h2 className="m-0 font-heading text-[60px] font-semibold leading-[1.08] text-white max-[1024px]:text-[40px] max-[1024px]:leading-[45px] max-[767px]:text-[25px] max-[767px]:leading-[30px]">
              Smarter Fleet <span className="text-[#94C744]">Operations</span>
            </h2>
            </FadeInUp>
            <p className="mt-5 mb-0 font-body text-[16px] font-normal leading-[1.5] text-[#A1A1AA] max-[767px]:text-[14px] max-[767px]:leading-[1.6]">
              Technology that helps businesses manage and operate their EV fleets — from vehicle status and fleet overviews to charging activity and operational data, in one place.
            </p>
          </div>
          <div className="min-w-0 p-[10px]">
            <Image
              src="/images/fleet-dashboard.jpg"
              alt="Maverick fleet concept view"
              width={742}
              height={502}
              className="block h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}