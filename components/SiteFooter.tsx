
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
  ["EV Charging Infrastructure", "/solutions/"],
  ["Fleet Management", "/solutions/"],
  ["Partnership Models", "/partnerships/"],
  ["Enquiries Inbox", "/contact/"],
];

const footerKeywords = [
  "Technology",
  "Infrastructure",
  "Scale",
  "Precision",
  "Partnership",
];

function SocialIcons() {
  return (
    <div className="flex items-center gap-[5px]">
      <span
        aria-label="Facebook"
        className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#A1A1AA] bg-[#0A0C07] text-[#FFFFFFA6]"
      >
        <svg viewBox="0 0 512 512" className="h-[15px] w-[15px] fill-current">
          <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z" />
        </svg>
      </span>

      <span
        aria-label="YouTube"
        className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#A1A1AA] bg-[#0A0C07] text-[#FFFFFFA6]"
      >
        <svg viewBox="0 0 576 512" className="h-[15px] w-[15px] fill-current">
          <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
        </svg>
      </span>
    </div>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 mt-0 font-body text-[14px] font-normal uppercase leading-[21px] tracking-[1.6px] text-[#A1A1AA]">
      {children}
    </h2>
  );
}

export default function SiteFooter() {
  return (
    <footer className="w-full bg-[#0A0C07] pt-[100px] pb-[100px] text-white max-[1024px]:pt-[50px] max-[1024px]:pb-[50px] max-[767px]:pt-[20px] max-[767px]:pb-[20px]">
      <div className="mx-auto w-full max-w-[1300px]">
        <div className="grid grid-cols-[30%_23.5%_22.51%_23.5%] max-[1024px]:grid-cols-2 max-[767px]:grid-cols-1">
          <div className="px-[10px]">
            <Link
              href="/"
              aria-label="Maverick EV home"
              className="mb-5 inline-block"
            >
              <Image
                src="/images/maverick-logo.png"
                alt="Maverick EV"
                width={1600}
                height={860}
                className="block h-auto w-[120px]"
              />
            </Link>

            <p className="mb-5 mt-0 font-body text-[14px] font-normal leading-[1.8571428571] text-[#A1A1AA]">
              End-to-end EV infrastructure and technology
              <br />
              — built for businesses, fleets and
              <br />
              organisations ready to move forward.
            </p>

            <SocialIcons />
          </div>

          <div className="px-[10px]">
            <FooterHeading>Navigate</FooterHeading>

            <nav aria-label="Footer navigation">
              <ul className="m-0 flex list-none flex-col gap-[6px] p-0">
                {navigation.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="font-body text-[14px] font-normal leading-[1.5] text-[#A1A1AA] transition-colors duration-300 hover:text-[#94C744]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="px-[10px]">
            <FooterHeading>Solutions</FooterHeading>

            <nav aria-label="Footer solutions">
              <ul className="m-0 flex list-none flex-col gap-[6px] p-0">
                {solutionLinks.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className={`font-body text-[14px] font-normal leading-[1.5] transition-colors duration-300 hover:text-[#94C744] ${
                        label === "Enquiries Inbox"
                          ? "text-[#94C744]"
                          : "text-[#A1A1AA]"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="px-[10px]">
            <FooterHeading>Start Here</FooterHeading>

            <h3 className="mb-5 mt-0 font-heading text-[22px] font-semibold leading-[1.2] text-white">
              Ready to build the electric future?
            </h3>

            <Link
              href="/contact/"
              className="mb-5 inline-flex items-center justify-center rounded-full bg-[#6A9A1E] px-[30px] py-4 font-body text-[16px] font-normal leading-[1.5] text-white transition-shadow duration-300 hover:shadow-[0_0_10px_#94C744]"
            >
              Partner With Us →
            </Link>

            <a
              href="mailto:hello@maverickev.com"
              className="block font-body text-[14px] font-normal leading-[1.5] text-[#A1A1AA] transition-colors duration-300 hover:text-[#94C744]"
            >
              hello@maverickev.com
            </a>
          </div>
        </div>

        <div className="my-[50px] h-px w-full bg-[#A1A1AA33]" />

        <div className="grid grid-cols-2 items-center max-[1024px]:grid-cols-1">
          <div className="px-[10px]">
            <p className="m-0 font-body text-[12px] font-normal leading-[1.5] text-[#A1A1AA] max-[1024px]:text-center max-[1024px]:border-t max-[1024px]:border-[#A1A1AA33] max-[1024px]:px-[10px] max-[1024px]:pt-5 max-[767px]:mt-5">
              Copyright © 2027{" "}
              <span className="font-bold text-[#6A9A1E]">Maverick EV</span>
              {" | "}Designed &amp; Developed by{" "}
              <a
                href="https://shortmelon.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#6A9A1E] transition-colors hover:text-[#94C744]"
              >
                Shortmelon
              </a>
            </p>
          </div>

          <div className="flex items-center justify-end gap-2 px-[10px] max-[1024px]:justify-center max-[767px]:mt-[10px] max-[767px]:flex-wrap">
            {footerKeywords.map((keyword, index) => (
              <span
                key={keyword}
                className="inline-flex items-center gap-2 font-body text-[12px] font-normal leading-[1.5] text-[#A1A1AA]"
              >
                {index > 0 && (
                  <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#94C744]" />
                )}
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
