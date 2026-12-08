import FadeInUp from "@/components/FadeInUp";
const items = [
  { number: "01", title: "Infrastructure", description: "Charging networks and physical EV infrastructure." },
  { number: "02", title: "Infrastructure", description: "Charging networks and physical EV infrastructure." },
  { number: "03", title: "Infrastructure", description: "Charging networks and physical EV infrastructure." },
  { number: "04", title: "Infrastructure", description: "Charging networks and physical EV infrastructure." },
];

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="w-full bg-white py-[100px] max-[1024px]:py-[50px] max-[767px]:py-[20px]">
      <div className="mx-auto w-full max-w-[1300px] px-[10px]">
        <div className="grid grid-cols-[70%_30%] max-[767px]:grid-cols-1">
          <div className="p-[10px]">
            <p className="mb-5 flex items-center gap-2 font-body text-[12px] font-semibold leading-[1.5] tracking-[2.5px] text-[#6A9A1E] uppercase before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-[#94C744] before:content-[''] max-[767px]:mb-[15px]">
              What We Do
            </p>

             <FadeInUp delay={0.1}>
            <h2 className="m-0 font-heading text-[60px] font-semibold leading-[65px] text-[#0A0C07] max-[1024px]:text-[40px] max-[1024px]:leading-[45px] max-[767px]:text-[25px] max-[767px]:leading-[30px]">
              EV Infrastructure. Hardware.
              <br />
              Software. <span className="text-[#6A9A1E]">Built to Work Together.</span>
            </h2>
            </FadeInUp>
            <p className="mt-5 mb-0 font-body text-[16px] font-normal leading-[1.8571428571] text-[#52525B]">
              Maverick EV brings together technology, infrastructure and operational models to help organisations participate in the growing EV ecosystem — end to end.
            </p>
          </div>
        </div>
        <div className="mt-[50px] grid grid-cols-4 gap-y-[10px] max-[1024px]:mt-5 max-[1024px]:grid-cols-2 max-[767px]:mt-0 max-[767px]:grid-cols-1">
          {items.map((item, index) => (
            <article
              key={item.number}
              className="relative min-w-0 border-t border-[#6A9A1E] p-[10px] first:pl-0 max-[1024px]:border-t-0 max-[1024px]:[&:nth-child(odd)]:border-r max-[1024px]:[&:nth-child(odd)]:border-[#6A9A1E] max-[1024px]:[&:nth-child(even)]:border-r-0 max-[1024px]:[&:nth-child(3)]:mt-[10px] max-[1024px]:[&:nth-child(4)]:mt-[10px] max-[767px]:mt-0 max-[767px]:border-r-0 max-[767px]:border-b max-[767px]:px-0 max-[767px]:py-[10px] max-[767px]:last:border-b-0"
            >
              <span
                aria-hidden="true"
                className={`absolute -top-[8px] h-[14px] w-[14px] rounded-full bg-[#94C744] max-[1024px]:hidden ${index === 0 ? "-left-[2px]" : "left-[10px]"}`}
              />
              <p className="mb-5 font-body text-[16px] font-semibold leading-[1.8571428571] text-[#6A9A1E]">
                {item.number}
              </p>
              <h3 className="mb-5 font-heading text-[22px] font-semibold leading-[1.3] text-[#0A0C07] uppercase">
                {item.title}
              </h3>
              <p className="m-0 font-body text-[16px] font-normal leading-[1.8571428571] text-[#52525B]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}