import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import MarketingPageIntro from "@/components/MarketingPageIntro";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="bg-maverick-dark">
        <MarketingPageIntro eyebrow="Contact" title="Let's Build What's Next." description="Business enquiries, partnerships, demos and quotes — one form, straight to our team." />
        <section className="bg-[#0F0F11] px-[10px] py-[100px] max-[1024px]:py-[50px] max-[767px]:py-[20px]">
          <div className="mx-auto grid w-full max-w-[1300px] grid-cols-[35%_65%] gap-[30px] max-[767px]:grid-cols-1 max-[767px]:gap-5">
            <aside className="flex flex-col gap-[30px] p-[10px]">
              <div>
                <h2 className="mb-3 font-heading text-[22px] font-semibold text-white">Email</h2>
                <a href="mailto:hello@maverickev.com" className="font-body text-[16px] text-maverick-accent">hello@maverickev.com</a>
              </div>
              <div>
                <h2 className="mb-3 font-heading text-[22px] font-semibold text-white">Phone</h2>
                <p className="m-0 font-body text-[16px] text-maverick-accent">Shared on enquiry</p>
              </div>
              <div>
                <h2 className="mb-3 font-heading text-[22px] font-semibold text-white">Office</h2>
                <p className="m-0 font-body text-[16px] text-maverick-accent">Details shared on enquiry</p>
              </div>
              <div>
                <h2 className="mb-3 font-heading text-[22px] font-semibold text-white">Follow</h2>
              </div>
            </aside>
            <div className="border border-[#A1A1AA45] p-[35px] max-[767px]:p-5">
              <h2 className="mb-[30px] font-heading text-[30px] font-semibold text-white">Send an enquiry</h2>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
