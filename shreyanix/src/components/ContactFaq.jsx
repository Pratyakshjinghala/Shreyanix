import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

/* ===== SEO FRIENDLY FAQ DATA ===== */
const faqs = [
  {
    q: "How can I contact ShreyaNix Solutions?",
    a: "You can contact us using the contact form on this page. Our team usually responds within 24 business hours.",
  },
  {
    q: "How quickly will I receive a response?",
    a: "Most enquiries are answered within 24 business hours. Complex requests may take slightly longer.",
  },
  {
    q: "Do you work with startups and enterprises?",
    a: "Yes. We work with startups, growing businesses, and enterprises by building scalable digital solutions.",
  },
  {
    q: "What services does ShreyaNix Solutions provide?",
    a: "We provide web development, mobile apps, UI/UX design, SaaS solutions, cloud infrastructure, SEO, and maintenance services.",
  },
  {
    q: "Is my enquiry data secure?",
    a: "Absolutely. Your data is securely stored and only accessible by authorized administrators.",
  },
];

const ContactFaq = () => {
  const [open, setOpen] = useState(null);

  return (
    <section className="bg-[#0F172A] py-28">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        {/* HEADER */}
        <div className="text-center mb-14">
          <p className="text-sm tracking-widest text-[#FF8F00] mb-3">
            SUPPORT
          </p>
          <h2
            className="text-3xl md:text-4xl font-semibold
            bg-gradient-to-r from-[#FF8F00] to-[#E53935]
            bg-clip-text text-transparent"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 mt-4">
            Quick answers to common questions about our services.
          </p>
        </div>

        {/* FAQ LIST */}
        <div className="space-y-4">
          {faqs.map((item, i) => {
            const isOpen = open === i;

            return (
              <div
                key={i}
                className="bg-[#121212] border border-[#2A2A2A]
                rounded-2xl px-6 py-5"
              >
                {/* QUESTION */}
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <span className="text-white font-medium">
                    {item.q}
                  </span>

                  <FaChevronDown
                    className={`text-[#FF8F00] transition-transform duration-300
                    ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {/* ANSWER */}
                <div
                  className={`grid transition-all duration-500 ease-in-out
                  ${isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}
                  `}
                >
                  <div className="overflow-hidden text-gray-400 leading-relaxed">
                    {item.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactFaq;
