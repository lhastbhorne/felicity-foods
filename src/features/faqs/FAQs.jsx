import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What can I buy from Felicity Food Ventures?",
    answer:
      "You can shop for groceries, food provisions, household essentials and other everyday items available in our online store.",
  },
  {
    question: "How do I place an order?",
    answer:
      "Browse our shop, add your preferred products to your cart and proceed to checkout. Provide your contact and delivery details to submit your order. Our team will review it and contact you with the next steps.",
  },
  {
    question: "Do I pay immediately after placing an order?",
    answer:
      "No. Submitting an order does not automatically process a payment. Our team will review your order, confirm product availability and communicate the total cost and payment instructions.",
  },
  {
    question: "Can I shop for someone else?",
    answer:
      "Yes! You can place an order for someone else. Simply provide the recipient's name, contact information and delivery address during checkout.",
  },
  {
    question: "What if I cannot find a product in the shop?",
    answer:
      "You can submit a custom shopping request for products that are not listed in our store. Include the product name, preferred brand, quantity and any special instructions. We will check availability and get back to you.",
  },
  {
    question: "Can I request a specific brand or quantity?",
    answer:
      "Yes. You can include your preferred brands, quantities and product specifications when placing an order or submitting a custom shopping request. Availability will be confirmed by our team.",
  },
  {
    question: "Do you deliver everywhere in Nigeria?",
    answer:
      "Delivery availability depends on your location. Contact our team or provide your delivery address when placing an order so we can confirm whether delivery is available and discuss any applicable charges.",
  },
  {
    question: "How can I contact Felicity Food Ventures?",
    answer:
      "You can reach us through WhatsApp at 08147020274 or send an email to ffv.paystack@gmail.com. Our team will be happy to assist you.",
  },
];

function FAQs() {
  const [activeIndex, setActiveIndex] = useState(null);

  function toggleFAQ(index) {
    setActiveIndex((currentIndex) => (currentIndex === index ? null : index));
  }

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#245B3E]">
            FAQs
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#123D2B] sm:text-4xl">
            Frequently asked questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Everything you need to know about shopping with Felicity Food
            Ventures.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                key={faq.question}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isOpen
                    ? "border-[#245B3E]/30 bg-[#F5F2E9]/40"
                    : "border-gray-200 bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left transition-colors hover:bg-[#F5F2E9] sm:px-7"
                >
                  <span className="font-semibold leading-6 text-[#123D2B]">
                    {faq.question}
                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#245B3E]/10 text-[#245B3E]">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={answerId}
                    className="border-t border-gray-200/70 px-5 py-5 sm:px-7"
                  >
                    <p className="text-sm leading-7 text-gray-600">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl bg-[#123D2B] px-6 py-8 text-center sm:px-10">
          <h3 className="text-xl font-bold text-white">
            Still have questions?
          </h3>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-white/75">
            We're happy to help you with your shopping enquiries and orders.
            Reach out to our team.
          </p>

          <a
            href="https://wa.me/2348147020274"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#E8B85C] px-6 py-3 text-sm font-bold text-[#123D2B] transition hover:bg-white"
          >
            Chat with us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default FAQs;
