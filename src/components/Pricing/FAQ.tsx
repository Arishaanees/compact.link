import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "Can I upgrade my plan anytime?",
    answer:
      "Yes. You can upgrade or downgrade your subscription whenever you want.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Yes, we offer refunds according to our refund policy.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. There are no long-term contracts.",
  },
  {
    question: "Do you offer Enterprise plans?",
    answer:
      "Yes. Contact our sales team for a custom enterprise solution.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          Frequently Asked Questions
        </h2>

        <div className="mt-12 space-y-4">

          {faqs.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-xl shadow"
            >

              <button
                onClick={() => setOpen(open === index ? -1 : index)}
                className="w-full flex justify-between items-center p-6"
              >

                <span className="font-semibold text-left">
                  {item.question}
                </span>

                {open === index ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}

              </button>

              {open === index && (
                <div className="px-6 pb-6 text-gray-500">
                  {item.answer}
                </div>
              )}

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default FAQ;