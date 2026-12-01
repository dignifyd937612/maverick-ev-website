"use client";

export default function ContactForm() {
  return (
    <form className="text-white" onSubmit={(event) => event.preventDefault()}>
      <div className="grid grid-cols-2 gap-x-5 gap-y-[22px] max-[767px]:grid-cols-1">
        <label className="flex flex-col gap-[10px] font-body text-[14px] font-medium text-white">
          Name *
          <input className="min-h-[50px] w-full border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none placeholder:text-maverick-accent focus:border-maverick-primary" name="name" type="text" placeholder="Your full name" required />
        </label>
        <label className="flex flex-col gap-[10px] font-body text-[14px] font-medium text-white">
          Company *
          <input className="min-h-[50px] w-full border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none placeholder:text-maverick-accent focus:border-maverick-primary" name="company" type="text" placeholder="Organisation name" required />
        </label>
        <label className="flex flex-col gap-[10px] font-body text-[14px] font-medium text-white">
          Email *
          <input className="min-h-[50px] w-full border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none placeholder:text-maverick-accent focus:border-maverick-primary" name="email" type="email" placeholder="you@company.com" required />
        </label>
        <label className="flex flex-col gap-[10px] font-body text-[14px] font-medium text-white">
          Phone *
          <input className="min-h-[50px] w-full border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none placeholder:text-maverick-accent focus:border-maverick-primary" name="phone" type="tel" placeholder="+91 98989 89898" required />
        </label>
        <label className="flex flex-col gap-[10px] font-body text-[14px] font-medium text-white">
          Organisation Type *
          <select className="min-h-[50px] w-full border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none focus:border-maverick-primary [&_option]:text-maverick-secondary" name="organisationType" defaultValue="" required>
            <option value="" disabled>Select</option>
          </select>
        </label>
        <label className="flex flex-col gap-[10px] font-body text-[14px] font-medium text-white">
          Enquiry Type *
          <select className="min-h-[50px] w-full border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none focus:border-maverick-primary [&_option]:text-maverick-secondary" name="enquiryType" defaultValue="" required>
            <option value="" disabled>Select</option>
          </select>
        </label>
        <label className="col-span-full flex flex-col gap-[10px] font-body text-[14px] font-medium text-white max-[767px]:col-span-1">
          Message
          <textarea className="min-h-[140px] w-full resize-y border border-[#A1A1AA45] bg-[#FFFFFF08] px-[15px] py-[13px] font-body text-[14px] font-normal text-white outline-none focus:border-maverick-primary" name="message" rows={5} />
        </label>
      </div>
      <button type="submit" className="mt-[25px] inline-flex min-h-12 items-center gap-[18px] rounded-full border-0 bg-maverick-primary px-[30px] py-4 font-body text-[16px] leading-none text-maverick-secondary transition-colors hover:bg-white">
        Submit Enquiry <span>→</span>
      </button>
    </form>
  );
}
