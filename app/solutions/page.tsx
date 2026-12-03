import type { ReactNode } from "react";
import Link from "next/link";
import FadeInUp from "@/components/FadeInUp";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";

const fleetFeatures = [
  { label: "Fleet Overview", className: "" },
  { label: "Vehicle Status", className: "" },
  { label: "Charging Activity", className: "max-[768px]:col-span-2 max-[768px]:mt-[10px]" },
];

function SolutionImageCard({
  image,
  number,
}: {
  image: string;
  number: string;
}) {
  return (
    <div
      className="group relative m-[10px] min-w-0 border border-[#52525B] bg-center bg-cover bg-no-repeat p-[30px] transition-[border-color,box-shadow] duration-300 hover:border-[#94C74466] hover:shadow-[0_0_30px_rgba(148,199,68,0.41)] max-[768px]:p-[10px]"
      style={{ backgroundImage: `url('${image}')` }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(180deg, #12160BA6 42%, #0A0C07 80%)",
          opacity: 0.86,
        }}
      />
      <div className="relative z-[1] flex flex-col min-[1025px]:h-full min-[1025px]:justify-end">
        <div className="mb-5 h-[50px]" />
        <div className="mb-5 h-[80px]" />
        <div className="mt-[180px] p-[10px] max-[768px]:mt-0">
          <h2 className="m-0 font-heading text-[80px] leading-[65px] font-semibold text-[#FFFFFF1F] uppercase max-[1025px]:text-[30px] max-[1025px]:leading-[45px] max-[768px]:text-[20px] max-[768px]:leading-[30px]">
            {number}
          </h2>
        </div>
      </div>
    </div>
  );
}

function OperatingModel({
  name,
  description,
  className = "",
}: {
  name: string;
  description: string;
  className?: string;
}) {
  return (
    <div className={`grid grid-cols-[20%_80%] items-center border border-[#A1A1AA29] py-[8px] max-[768px]:grid-cols-1 ${className}`}>
      <div className="p-[10px]">
        <FadeInUp>
          <h2 className="m-0 font-heading text-[25px] leading-[25px] font-semibold text-[#94C744] max-[1025px]:leading-[30px] max-[768px]:text-[20px] max-[768px]:leading-[25px]">
            {name}
          </h2>
        </FadeInUp>
      </div>
      <div className="p-[10px]">
        <p className="m-0 font-body text-[12px] leading-[1.8571428571] font-normal tracking-[1px] text-[#A1A1AA] uppercase">
          {description}
        </p>
      </div>
    </div>
  );
}

function FleetFeature({ label }: { label: string }) {
  return (
    <Link
      href="#"
      className="inline-flex w-max max-w-full items-center justify-center rounded-full border border-[#FFFFFF54] bg-[#0A0C0700] px-[30px] py-[14px] font-body text-[12px] leading-none font-normal !text-white"
    >
      {label}
    </Link>
  );
}

function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex w-max items-center justify-center rounded-full bg-[#6A9A1E] px-[30px] py-4 font-body text-[16px] leading-none font-normal !text-white"
    >
      {children}
    </Link>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <Header />
      <main>
        <section
          className="relative -mt-[122px] w-full bg-[#0F0F11] bg-center bg-repeat bg-[length:38%_auto]"
          style={{ backgroundImage: "url('/images/section-pattern.webp')" }}
        >
          <div className="relative w-full bg-[#12160BC7] px-[10px] pt-[300px] pb-[100px] before:pointer-events-none before:absolute before:inset-0 before:bg-[#12160B] before:opacity-[0.63] before:content-[''] max-[1025px]:pt-[200px] max-[1025px]:pb-[50px] max-[768px]:pt-[150px] max-[768px]:pb-[20px]">
            <div className="relative z-[1] mx-auto grid w-full max-w-[1300px] grid-cols-[65%_35%] max-[1025px]:grid-cols-1">
              <div className="p-[10px]">
                <FadeInUp className="mb-5">
                  <p className="m-0 font-body text-[12px] leading-[1.8571428571] font-semibold tracking-[2.5px] text-[#6A9A1E] uppercase">
                    Solutions
                  </p>
                </FadeInUp>
                <FadeInUp className="mb-5">
                  <h2 className="m-0 font-heading text-[101px] leading-[105px] font-bold text-white uppercase max-[1025px]:text-[50px] max-[1025px]:leading-[55px] max-[768px]:text-[30px] max-[768px]:leading-[35px]">
                    What We <span className="text-[#94C744]">Build</span>
                  </h2>
                </FadeInUp>
                <p className="m-0 font-body text-[16px] leading-[1.8571428571] font-normal text-[#A1A1AA]">
                  Two solution pillars — EV charging infrastructure and fleet management — built to work together across hardware, software and operations.
                </p>
              </div>
              <div className="hidden" />
            </div>
          </div>
        </section>

        <section
          className="relative w-full bg-[#0F0F11] bg-center bg-repeat bg-[length:38%_auto]"
          style={{ backgroundImage: "url('/images/section-pattern.webp')" }}
        >
          <div className="relative w-full bg-[#12160BC7] px-[10px] py-[100px] before:pointer-events-none before:absolute before:inset-0 before:bg-[#12160B] before:opacity-[0.63] before:content-[''] max-[1025px]:py-[50px] max-[768px]:py-[20px]">
            <div className="relative z-[1] mx-auto w-full max-w-[1300px]">
              <div id="infrastructure" className="grid grid-cols-2 max-[1025px]:grid-cols-1">
                <SolutionImageCard
                  image="/images/charging-infrastructure.png"
                  number="01"
                />

                <div className="flex min-w-0 flex-col justify-center p-[10px]">
                  <FadeInUp className="mb-5">
                    <p className="m-0 font-body text-[12px] leading-[1.8571428571] font-semibold tracking-[2.5px] text-[#6A9A1E] uppercase">
                      01 — Infrastructure
                    </p>
                  </FadeInUp>

                  <FadeInUp className="mb-5">
                    <h2 className="m-0 font-heading text-[60px] leading-[65px] font-semibold text-white max-[1025px]:text-[40px] max-[1025px]:leading-[45px] max-[768px]:text-[25px] max-[768px]:leading-[30px]">
                      EV Charging Infrastructure
                    </h2>
                  </FadeInUp>

                  <p className="mb-5 font-body text-[16px] leading-[1.8571428571] font-normal text-[#A1A1AA]">
                    A complete EV charging infrastructure offering — delivered through operating models that fit how your organisation wants to own and run the business.
                  </p>

                  <div>
                    <OperatingModel
                      name="COCO"
                      description="Company Owned. Company Operated."
                    />
                    <OperatingModel
                      name="FOFO"
                      description="Franchise Owned. Franchise Operated."
                      className="my-[10px]"
                    />
                    <OperatingModel
                      name="EOFO"
                      description="Entrepreneur Owned. Franchise Operated."
                    />
                  </div>

                  <div className="mt-[20px]">
                    <PrimaryButton href="/contact/">
                      Discuss Your Project →
                    </PrimaryButton>
                  </div>
                </div>
              </div>

              <div
                id="fleet-management"
                className="mt-[100px] grid grid-cols-2 max-[1025px]:mt-[50px] max-[768px]:mt-[20px] max-[1025px]:flex max-[1025px]:flex-col-reverse"
              >
                <div className="flex min-w-0 w-full flex-col justify-center p-[10px]">
                  <FadeInUp className="mb-5">
                    <p className="m-0 font-body text-[12px] leading-[1.8571428571] font-semibold tracking-[2.5px] text-[#6A9A1E] uppercase">
                      02 — Technology
                    </p>
                  </FadeInUp>

                  <FadeInUp className="mb-5">
                    <h2 className="m-0 font-heading text-[60px] leading-[65px] font-semibold text-white max-[1025px]:text-[40px] max-[1025px]:leading-[45px] max-[768px]:text-[25px] max-[768px]:leading-[30px]">
                      Fleet Management
                    </h2>
                  </FadeInUp>

                  <p className="mb-5 font-body text-[16px] leading-[1.8571428571] font-normal text-[#A1A1AA]">
                    Fleet management technology for EV operations — helping businesses manage and operate their electric fleets through one technology layer.
                  </p>

                  <div className="grid grid-cols-[26%_26%_47.662%] items-start max-[768px]:grid-cols-2">
                    {fleetFeatures.map((feature) => (
                      <div className={feature.className} key={feature.label}>
                        <FleetFeature label={feature.label} />
                      </div>
                    ))}
                  </div>

                  <div className="mt-[20px] grid grid-cols-2 max-[768px]:mt-[10px] max-[768px]:grid-cols-1 max-[768px]:min-h-[43px]">
                    <div>
                      <FleetFeature label="Operational Data" />
                    </div>
                    <div />
                  </div>

                  <div className="mt-[20px]">
                    <PrimaryButton href="/contact/">
                      Request a Demo →
                    </PrimaryButton>
                  </div>
                </div>

                <div className="w-full min-w-0">
                  <SolutionImageCard
                    image="/images/photo-1551288049-bebda4e38f71-scaled.jpg"
                    number="02"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="relative w-full border-t border-[#A1A1AA] bg-[#0F0F11] bg-center bg-repeat bg-[length:38%_auto]"
          style={{ backgroundImage: "url('/images/section-pattern.webp')" }}
        >
          <div className="relative w-full bg-[#12160BC7] px-[10px] py-[50px] before:pointer-events-none before:absolute before:inset-0 before:bg-[#12160B] before:opacity-[0.63] before:content-[''] max-[768px]:py-[20px]">
            <div className="relative z-[1] mx-auto grid w-full max-w-[1300px] grid-cols-2 max-[768px]:grid-cols-1">
              <div className="flex items-center p-[10px]">
                <FadeInUp>
                  <h2 className="m-0 font-heading text-[30px] leading-[35px] font-semibold text-white max-[1025px]:text-[25px] max-[1025px]:leading-[30px] max-[768px]:text-[20px] max-[768px]:leading-[25px]">
                    Not sure where to start?
                  </h2>
                </FadeInUp>
              </div>
              <div className="flex items-center justify-end p-[10px] max-[768px]:justify-start">
                <PrimaryButton href="/contact/">Get a Quote →</PrimaryButton>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
