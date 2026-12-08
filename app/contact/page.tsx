
"use client";

import { useState, type FormEvent } from "react";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { motion } from "motion/react";

const contactDetails = [
  {
    label: "Email",
    value: "hello@maverickev.com",
    viewBox: "0 0 512 512",
    path: "M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z",
  },
  {
    label: "Phone",
    value: "Shared on enquiry",
    viewBox: "0 0 512 512",
    path: "M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z",
  },
  {
    label: "Office",
    value: "Details shared on enquiry",
    viewBox: "0 0 384 512",
    path: "M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z",
  },
];

const organisationTypes = [
  "Corporate Organisation",
  "Fleet Operator",
  "Government / Public Sector",
  "Hardware Partner",
  "Software / Technology Partner",
  "Business / Franchise Partner",
  "EV Ecosystem Company",
  "Other",
];

const enquiryTypes = [
  "Partner With Us",
  "Get a Quote",
  "Request a Demo",
  "Discuss Your Project",
  "General Enquiry",
];

const fieldClass =
  "h-[40px] w-full rounded-none border-0 border-b border-[#FFFFFF3B] bg-white px-[14px] py-[5px] font-body text-[14px] font-normal leading-[1.4] text-[#0A0C07] outline-none placeholder:text-[#808285] focus:border-[#94C744] focus:ring-0";

function ContactIconBox({
  label,
  value,
  viewBox,
  path,
}: {
  label: string;
  value: string;
  viewBox: string;
  path: string;
}) {
  return (
    <div className="flex items-start gap-[15px]">
      <span className="inline-flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[5px] border border-white text-white">
        <svg
          viewBox={viewBox}
          className="h-[26px] w-[26px] fill-current"
          aria-hidden="true"
        >
          <path d={path} />
        </svg>
      </span>
      <div className="flex min-w-0 flex-col">
        <h2 className="m-0 font-body text-[16px] font-normal leading-[26px] text-[#A1A1AA]">
          {label}
        </h2>
        <p className="m-0 font-body text-[16px] font-normal leading-[26px] text-white">
          {value}
        </p>
      </div>
    </div>
  );
}

function SocialIcon({
  label,
  viewBox,
  path,
}: {
  label: string;
  viewBox: string;
  path: string;
}) {
  return (
    <span
      aria-label={label}
      className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#A1A1AA] text-[#FFFFFFA6]"
    >
      <svg
        viewBox={viewBox}
        className="h-[15px] w-[15px] fill-current"
        aria-hidden="true"
      >
        <path d={path} />
      </svg>
    </span>
  );
}

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      organisationType: String(formData.get("organisationType") ?? ""),
      enquiryType: String(formData.get("enquiryType") ?? ""),
    };

    setIsSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const API_BASE_URL =
        process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");

      if (!API_BASE_URL) {
        throw new Error(
          "API URL is not configured. Please check your .env.local file."
        );
      }

      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const responseText = await response.text();

      let result: {
        success?: boolean;
        message?: string;
        error?: string;
        errors?: {
          field?: string;
          message?: string;
        }[];
      } = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = { message: responseText };
      }

      if (!response.ok || result.success === false) {
        const validationErrors = result.errors
          ?.map((item) =>
            item.field
              ? `${item.field}: ${item.message}`
              : item.message
          )
          .filter(Boolean);

        throw new Error(
          validationErrors?.length
            ? validationErrors.join(" | ")
            : result.message ||
                result.error ||
                `Request failed with status ${response.status}`
        );
      }

      setSuccessMessage(
        result.message || "Your enquiry has been submitted successfully."
      );

      formElement.reset();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Header />

      <main className="w-full bg-[#12160B]">
        <section className="relative -mt-[122px] w-full bg-[#12160B]">
          <div className="mx-auto w-full max-w-[1300px]">
            <div className="relative bg-[#12160BC7] px-[10px] pb-[100px] pt-[300px] max-[1024px]:pb-[50px] max-[1024px]:pt-[200px] max-[767px]:pb-[20px] max-[767px]:pt-[150px] before:pointer-events-none before:absolute before:inset-0 before:bg-[#12160B]/[0.63] before:content-['']">
              <div className="relative z-10 flex flex-col items-start px-[10px]">
                <motion.div
                  className="mb-5 flex items-center gap-[7px] font-body text-[12px] font-semibold uppercase tracking-[2.5px] text-[#6A9A1E]"
                  initial={{ opacity: 0, y: "100%" }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                >
                  <span>Contact</span>
                </motion.div>

                <motion.h1
                  className="m-0 w-full font-heading text-[101px] font-bold uppercase leading-[105px] text-white max-[1024px]:text-[50px] max-[1024px]:leading-[55px] max-[767px]:text-[30px] max-[767px]:leading-[35px]"
                  initial={{ opacity: 0, y: "100%" }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                >
                  Let&apos;s Build{" "}
                  <span className="text-[#94C744]">What&apos;s Next.</span>
                </motion.h1>

                <p className="mb-0 mt-5 font-body text-[16px] font-normal leading-[1.5] text-[#A1A1AA]">
                  Business enquiries, partnerships, demos and quotes —
                  <br />
                  one form, straight to our team.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative w-full bg-[#12160B]">
          <div className="mx-auto w-full max-w-[1300px]">
            <div className="relative bg-[#12160BC7] px-[10px] py-[100px] max-[1024px]:py-[50px] max-[767px]:py-[20px] before:pointer-events-none before:absolute before:inset-0 before:bg-[#12160B]/[0.63] before:content-['']">
              <div className="relative z-10 grid grid-cols-1 min-[1025px]:grid-cols-[40%_60%]">
                <aside className="flex min-w-0 flex-col justify-center px-[10px] py-[10px]">
                  <div className="flex flex-col gap-5">
                    {contactDetails.map((item) => (
                      <ContactIconBox key={item.label} {...item} />
                    ))}
                  </div>

                  <div className="my-[35px] h-px w-full bg-[#A1A1AA3D]" />

                  <h2 className="mb-5 mt-0 font-body text-[12px] font-normal uppercase leading-[18px] tracking-[2px] text-[#A1A1AA]">
                    Follow
                  </h2>

                  <div className="flex items-center gap-[5px]">
                    <SocialIcon
                      label="Facebook"
                      viewBox="0 0 512 512"
                      path="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"
                    />
                    <SocialIcon
                      label="YouTube"
                      viewBox="0 0 576 512"
                      path="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"
                    />
                  </div>
                </aside>

                <div className="relative m-[10px] min-w-0 border border-[#52525B] bg-[#6A9A1E] bg-[url('/images/section-pattern.webp')] bg-[length:100%_auto] bg-repeat p-[50px] max-[1024px]:p-[30px] max-[767px]:p-[10px] before:pointer-events-none before:absolute before:inset-0 before:bg-[#0A0C07]/[0.75] before:content-['']">
                  <div className="relative z-10">
                    <div className="mb-5 pt-[2px] pb-[2px]">
                      <div className="h-[4px] w-[15%] bg-[#94C744]" />
                    </div>

                    <h2 className="mb-5 mt-0 font-heading text-[30px] font-semibold leading-[35px] text-white max-[1024px]:text-[25px] max-[1024px]:leading-[30px] max-[767px]:text-[20px] max-[767px]:leading-[25px]">
                      Send an enquiry
                    </h2>

                    <form
                      className="-mx-[5px] grid grid-cols-2 gap-x-0 gap-y-[21px] max-[767px]:grid-cols-1"
                      onSubmit={handleSubmit}
                    >
                      <div className="px-[5px]">
                        <label
                          htmlFor="contact-name"
                          className="mb-0 block font-body text-[12px] font-normal uppercase leading-[18px] tracking-[2px] text-white"
                        >
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your full name"
                          className={fieldClass}
                        />
                      </div>

                      <div className="px-[5px]">
                        <label
                          htmlFor="contact-company"
                          className="mb-0 block font-body text-[12px] font-normal uppercase leading-[18px] tracking-[2px] text-white"
                        >
                          Company *
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          placeholder="Organisation name"
                          className={fieldClass}
                        />
                      </div>

                      <div className="px-[5px]">
                        <label
                          htmlFor="contact-email"
                          className="mb-0 block font-body text-[12px] font-normal uppercase leading-[18px] tracking-[2px] text-white"
                        >
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@company.com"
                          className={fieldClass}
                        />
                      </div>

                      <div className="px-[5px]">
                        <label
                          htmlFor="contact-phone"
                          className="mb-0 block font-body text-[12px] font-normal uppercase leading-[18px] tracking-[2px] text-white"
                        >
                          Phone *
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="+91 98989 89898"
                          className={fieldClass}
                        />
                      </div>

                      <div className="px-[5px]">
                        <label
                          htmlFor="contact-organisation-type"
                          className="mb-0 block font-body text-[12px] font-normal uppercase leading-[18px] tracking-[2px] text-white"
                        >
                          Organisation Type *
                        </label>
                        <div className="relative">
                          <select
                            id="contact-organisation-type"
                            name="organisationType"
                            required
                            defaultValue="Corporate Organisation"
                            className={`${fieldClass} appearance-none pr-[20px]`}
                          >
                            {organisationTypes.map((item) => (
                              <option key={item} value={item}>
                                {item}
                              </option>
                            ))}
                          </select>
                          <svg
                            viewBox="0 0 571.4 571.4"
                            className="pointer-events-none absolute right-[10px] top-1/2 h-[10px] w-[10px] -translate-y-1/2 fill-[#0A0C07]"
                            aria-hidden="true"
                          >
                            <path d="M571 393Q571 407 561 418L311 668Q300 679 286 679T261 668L11 418Q0 407 0 393T11 368 36 357H536Q550 357 561 368T571 393Z" />
                          </svg>
                        </div>
                      </div>

                      <div className="px-[5px]">
                        <label
                          htmlFor="contact-enquiry-type"
                          className="mb-0 block font-body text-[12px] font-normal uppercase leading-[18px] tracking-[2px] text-white"
                        >
                          Enquiry Type *
                        </label>
                        <div className="relative">
                          <select
                            id="contact-enquiry-type"
                            name="enquiryType"
                            required
                            defaultValue="Partner With Us"
                            className={`${fieldClass} appearance-none pr-[20px]`}
                          >
                            {enquiryTypes.map((item) => (
                              <option key={item} value={item}>
                                {item}
                              </option>
                            ))}
                          </select>
                          <svg
                            viewBox="0 0 571.4 571.4"
                            className="pointer-events-none absolute right-[10px] top-1/2 h-[10px] w-[10px] -translate-y-1/2 fill-[#0A0C07]"
                            aria-hidden="true"
                          >
                            <path d="M571 393Q571 407 561 418L311 668Q300 679 286 679T261 668L11 418Q0 407 0 393T11 368 36 357H536Q550 357 561 368T571 393Z" />
                          </svg>
                        </div>
                      </div>

                      <div className="col-span-2 px-[5px] max-[767px]:col-span-1">
                        <label
                          htmlFor="contact-message"
                          className="mb-0 block font-body text-[12px] font-normal uppercase leading-[18px] tracking-[2px] text-white"
                        >
                          Message *
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          required
                          minLength={10}
                          placeholder="Tell us about your project or requirement"
                          className="min-h-[80px] w-full resize-y rounded-none border-0 border-b border-[#FFFFFF3B] bg-white px-[14px] py-[5px] font-body text-[14px] font-normal leading-[1.4] text-[#0A0C07] outline-none placeholder:text-[#808285] focus:border-[#94C744] focus:ring-0"
                        />
                      </div>

                      <div className="col-span-2 px-[5px] max-[767px]:col-span-1">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex min-h-[33px] w-full items-center justify-center rounded-full border-0 bg-[#6A9A1E] px-6 py-0 font-body text-[16px] font-normal leading-none text-white transition-colors duration-300 hover:bg-[#94C744] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {isSubmitting
                            ? "Submitting..."
                            : "Submit Enquiry →"}
                        </button>

                        {successMessage && (
                          <p
                            role="status"
                            className="mt-3 text-sm text-green-400"
                          >
                            {successMessage}
                          </p>
                        )}

                        {errorMessage && (
                          <p
                            role="alert"
                            className="mt-3 text-sm text-red-400"
                          >
                            {errorMessage}
                          </p>
                        )}
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
