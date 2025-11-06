import React, { useState } from "react";

const faqs = [
  {
    question: "What is WhatsApp API and how does WABA Connect help with it?",
    answer:
      "WABA Connect provides easy access to the official WhatsApp Business API, enabling businesses to communicate with customers securely and efficiently.",
  },
  {
    question: "How does WABA Connect support WhatsApp Business API integration?",
    answer:
      "WABA Connect simplifies integration through user-friendly dashboards, onboarding support, and scalable API solutions tailored to your business needs.",
  },
  {
    question: "What are WhatsApp marketing services offered by WABA Connect?",
    answer:
      "WABA Connect offers a range of WhatsApp marketing services designed to boost your brand’s visibility and engagement. From sending promotional messages to running comprehensive WhatsApp marketing campaigns, we help you reach your target audience effectively.",
  },
  {
    question: "Why choose WABA Connect as your WhatsApp Business API provider?",
    answer:
      "We provide a reliable API platform, transparent pricing, and a team of experts to support your growth on WhatsApp Business API.",
  },
  {
    question: "Does WABA Connect help with obtaining the WhatsApp Green Tick?",
    answer:
      "Yes, we assist in verifying your WhatsApp Business account and applying for the official WhatsApp Green Tick badge.",
  },
  {
    question: "What makes WABA Connect a top WhatsApp marketing company?",
    answer:
      "Our automation tools, analytics dashboard, and expert campaign management make us one of the leading WhatsApp marketing solution providers.",
  },
  {
    question: "How can WABA Connect help with WhatsApp promotional campaigns?",
    answer:
      "We help you create, manage, and optimize promotional WhatsApp campaigns that increase engagement and conversions.",
  },
];

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-16 px-4 md:px-[10vw]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-[#0C1B11] mb-10">
          Faq's
        </h2>

        <div className="divide-y border border-gray-200 rounded-md">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b last:border-none border-gray-200">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-start gap-3 items-center py-2 px-4 text-left focus:outline-none"
              >
                <span className="text-2xl font-bold text-[#0C1B11] ml-4">
                  {activeIndex === index ? "−" : "+"}
                </span>
                <span
                  className={`font-bold text-gray-700 text-sm md:text-lg transition-colors duration-200 ${
                    activeIndex === index
                      ? "text-[#0C1B11]"
                      : "text-gray-800 hover:text-[#0C1B11]"
                  }`}
                >
                  {faq.question}
                </span>
                
              </button>

              {/* Answer */}
              {activeIndex === index && (
                <div className="px-8 py-5 text-gray-600 border-t border-gray-200 leading-relaxed animate-fadeIn">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
