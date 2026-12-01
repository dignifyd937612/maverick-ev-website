import Image from "next/image";
import Link from "next/link";

const navigation = [
  ["Home", "/"],
  ["Solutions", "/solutions/"],
  ["How We Work", "/how-we-work/"],
  ["Partnerships", "/partnerships/"],
  ["About Us", "/about-us/"],
  ["Contact", "/contact/"],
];

const solutionLinks = [
  ["EV Charging Infrastructure", "/solutions/#infrastructure"],
  ["Fleet Management", "/solutions/#fleet-management"],
  ["Partnership Models", "/partnerships/#operating-models"],
  ["Enquiries Inbox", "/contact/"],
];

export default function SiteFooter() {
  return (
    <footer className="w-full bg-[#0A0C07] px-[10px] pt-[80px] pb-[25px] text-white max-[767px]:pt-[45px] max-[767px]:pb-5">
      <div className="mx-auto w-full max-w-[1300px]">
        <div className="grid grid-cols-4 gap-[30px] pb-[50px] max-[1024px]:grid-cols-2 max-[767px]:grid-cols-1 max-[767px]:gap-[35px] max-[767px]:pb-[30px]">
          <div>
            <Link href="/" aria-label="Maverick EV home" className="inline-block">
              <Image src="/images/maverick-logo.png" alt="Maverick EV" width={1600} height={860} className="block h-auto w-[160px]" />
            </Link>
            <p className="my-[25px] font-body text-[14px] leading-[1.7] text-[#A1A1AA]">
              End-to-end EV infrastructure and technology
              <br />
              — built for businesses, fleets and
              <br />
              organisations ready to move forward.
            </p>
            <div className="flex gap-3">
              <span className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/25 text-[14px] text-white">f</span>
              <span className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/25 text-[14px] text-white">▶</span>
            </div>
          </div>

          <div>
            <h2 className="mb-[25px] font-heading text-[22px] font-semibold text-white">Navigate</h2>
            {navigation.map(([label, href]) => (
              <Link key={label} href={href} className="mb-[14px] block font-body text-[14px] leading-[1.4] text-[#A1A1AA] transition-colors hover:text-[#94C744]">{label}</Link>
            ))}
          </div>

          <div>
            <h2 className="mb-[25px] font-heading text-[22px] font-semibold text-white">Solutions</h2>
            {solutionLinks.map(([label, href]) => (
              <Link key={label} href={href} className="mb-[14px] block font-body text-[14px] leading-[1.4] text-[#A1A1AA] transition-colors hover:text-[#94C744]">{label}</Link>
            ))}
          </div>

          <div>
            <h2 className="mb-5 font-heading text-[22px] font-semibold text-white">Start Here</h2>
            <h3 className="mb-5 font-heading text-[25px] font-semibold leading-[1.2] text-white">Ready to build the electric future?</h3>
            <Link href="/contact/" className="mb-[22px] inline-flex items-center gap-[14px] rounded-full bg-[#94C744] px-[25px] py-[15px] font-body text-[14px] text-[#0A0C07] transition-colors hover:bg-white">
              Partner With Us <span>→</span>
            </Link>
            <a href="mailto:hello@maverickev.com" className="block font-body text-[14px] text-[#A1A1AA] transition-colors hover:text-[#94C744]">hello@maverickev.com</a>
          </div>
        </div>

        <div className="flex items-center justify-between gap-5 border-t border-white/20 pt-[25px] font-body text-[11px] leading-[1.5] text-[#A1A1AA] max-[767px]:items-start max-[767px]:flex-col max-[767px]:gap-[10px]">
          <span>Copyright © 2027 Maverick EV | Designed &amp; Developed by Shortmelon</span>
          <span>Technology&nbsp;&nbsp; Infrastructure&nbsp;&nbsp; Scale&nbsp;&nbsp; Precision&nbsp;&nbsp; Partnership</span>
        </div>
      </div>
    </footer>
  );
}