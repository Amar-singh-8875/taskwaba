import React from "react";
import {
  FaBullhorn,
  FaComments,
  FaCodeBranch,
  FaEnvelope,
  FaChartLine,
  FaCheckCircle,
  FaBookOpen,
} from "react-icons/fa";

const services = [
  // First row (from previous screenshot)
  {
    icon: <FaBullhorn className="text-white text-5xl" />,
    title: "Broadcast Communication",
    desc: "Push out your campaigns and engage with high response WhatsApp messages.",
  },
  {
    icon: <FaBullhorn className="text-white text-5xl" />,
    title: "Send Bulk Campaigns & Broadcast",
    desc: "Broadcast Promotional offers that get 90%+ open rates.",
  },
  {
    icon: <FaComments className="text-white text-5xl" />,
    title: "Chatbots",
    desc: "Create no-code chatbots to provide instant responses to common requests.",
  },
  {
    icon: <FaCodeBranch className="text-white text-5xl" />,
    title: "Easy API",
    desc: "Pre-built integrations let you integrate with your tech stack and configure in a few clicks.",
  },

  // New 4 cards (from second image)
  {
    icon: <FaEnvelope className="text-white text-5xl" />,
    title: "Collaborate using Team Inbox & Chat Widgets",
    desc: "Add WhatsApp widgets to your e-store & collaborate with unlimited team members to offer customer support at scale on WhatsApp.",
  },
  {
    icon: <FaChartLine className="text-white text-5xl" />,
    title: "Monitor Chat & Campaign Analytics",
    desc: "Monitor campaign performance, response & resolution times of your agents to improve your customer experience.",
  },
  {
    icon: <FaCheckCircle className="text-white text-5xl" />,
    title: "Green Tick Verification",
    desc: "WABA Connect helps you apply for the Green Tick on WhatsApp alongside your brand name to help you build credibility.",
  },
  {
    icon: <FaBookOpen className="text-white text-5xl" />,
    title: "Share Product Catalogs at Scale",
    desc: "Send product catalogs at scale to customers on WhatsApp as part of campaigns & auto-replies. Automate business easily.",
  },
];

const ComprehensiveSolutions = () => {
  return (
    <section className="px-[10vw] py-16 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-[40px] font-bold text-[#0a1a14] mb-6">
          Comprehensive WhatsApp API and Marketing Solutions
        </h2>

        {/* Description */}
        <p className="text-gray-700 text-base md:text-lg leading-relaxed font-semibold mb-10">
          WABA Connect offers comprehensive WhatsApp API solutions and WhatsApp
          marketing services to boost your business. As a top WhatsApp Business
          API provider and trusted Meta WhatsApp Solution Provider, we deliver
          seamless integration and effective WhatsApp business marketing
          strategies. Choose us for reliable WhatsApp Verified Service with the
          WhatsApp Green Tick and innovative WhatsApp promotion solutions.
        </p>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#f2f0f0] px-6 py-8 md:py-12 rounded-xl flex flex-col md:flex-row justify-center items-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className="bg-[#00BF1B] flex items-center justify-center rounded-full w-24 h-24 flex-shrink-0">
                {service.icon}
              </div>
              <div className="text-center md:text-left ">
                <h3 className="text-lg md:text-xl font-bold text-[#00BF1B]">
                  {service.title}
                </h3>
                <p className="mt-1 text-sm md:text-base leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComprehensiveSolutions;
