
"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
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
        throw new Error("API URL is not configured. Check your .env.local file.");
      }

      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const responseText = await response.text();

      let result: { message?: string; error?: string } = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = { message: responseText };
      }

      if (!response.ok) {
        throw new Error(
          result.message ||
            result.error ||
            `Request failed with status ${response.status}`
        );
      }

      setSuccessMessage(
        result.message || "Your enquiry has been submitted successfully."
      );

      form.reset();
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
    <form className="text-white" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-x-5 gap-y-[22px] max-[767px]:grid-cols-1">
        <label className="flex flex-col gap-[10px] font-body text-[14px] font-medium text-white">
          Name *
          <input
            className="min-h-[50px] w-full border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none placeholder:text-maverick-accent focus:border-maverick-primary"
            name="name"
            type="text"
            placeholder="Your full name"
            required
          />
        </label>

        <label className="flex flex-col gap-[10px] font-body text-[14px] font-medium text-white">
          Company *
          <input
            className="min-h-[50px] w-full border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none placeholder:text-maverick-accent focus:border-maverick-primary"
            name="company"
            type="text"
            placeholder="Organisation name"
            required
          />
        </label>

        <label className="flex flex-col gap-[10px] font-body text-[14px] font-medium text-white">
          Email *
          <input
            className="min-h-[50px] w-full border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none placeholder:text-maverick-accent focus:border-maverick-primary"
            name="email"
            type="email"
            placeholder="you@company.com"
            required
          />
        </label>

        <label className="flex flex-col gap-[10px] font-body text-[14px] font-medium text-white">
          Phone *
          <input
            className="min-h-[50px] w-full border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none placeholder:text-maverick-accent focus:border-maverick-primary"
            name="phone"
            type="tel"
            placeholder="+91 98989 89898"
            required
          />
        </label>

        <label className="flex flex-col gap-[10px] font-body text-[14px] font-medium text-white">
          Organisation Type *
          <select
            className="min-h-[50px] w-full border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none focus:border-maverick-primary [&_option]:text-maverick-secondary"
            name="organisationType"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Select
            </option>
            <option value="Corporate Organisation">
              Corporate Organisation
            </option>
            <option value="Fleet Operator">Fleet Operator</option>
            <option value="Government / Public Sector">
              Government / Public Sector
            </option>
            <option value="Hardware Partner">Hardware Partner</option>
            <option value="Software / Technology Partner">
              Software / Technology Partner
            </option>
            <option value="Business / Franchise Partner">
              Business / Franchise Partner
            </option>
            <option value="EV Ecosystem Company">EV Ecosystem Company</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="flex flex-col gap-[10px] font-body text-[14px] font-medium text-white">
          Enquiry Type *
          <select
            className="min-h-[50px] w-full border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none focus:border-maverick-primary [&_option]:text-maverick-secondary"
            name="enquiryType"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Select
            </option>
            <option value="Partner With Us">Partner With Us</option>
            <option value="Get a Quote">Get a Quote</option>
            <option value="Request a Demo">Request a Demo</option>
            <option value="Discuss Your Project">Discuss Your Project</option>
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </label>

        <label className="col-span-full flex flex-col gap-[10px] font-body text-[14px] font-medium text-white max-[767px]:col-span-1">
          Message
          <textarea
            className="min-h-[140px] w-full resize-y border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none focus:border-maverick-primary"
            name="message"
            rows={5}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-[25px] inline-flex min-h-12 items-center gap-[18px] rounded-full border-0 bg-maverick-primary px-[30px] py-4 font-body text-[16px] leading-none text-maverick-secondary transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Submit Enquiry"}
        {!isSubmitting && <span>→</span>}
      </button>

      {successMessage && (
        <p role="status" className="mt-4 text-sm text-green-400">
          {successMessage}
        </p>
      )}

      {errorMessage && (
        <p role="alert" className="mt-4 text-sm text-red-400">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
