import React from "react";
import { FaPaperPlane, FaCalendarAlt, FaFunnelDollar } from "react-icons/fa";

const MarketingCards = () => {
  const cards = [
    {
      icon: <FaPaperPlane className="text-green-500 text-4xl" />,
      title: "For Marketing Campaigns",
      desc: "Broadcast & set workflow to engage your audience",
    },
    {
      icon: <FaCalendarAlt className="text-green-500 text-4xl" />,
      title: "For Appointments & Bookings",
      desc: "Get ChatBot to take appointments in calendar",
    },
    {
      icon: <FaFunnelDollar className="text-green-500 text-4xl" />,
      title: "For Lead Qualification",
      desc: "Set workflow to capture more qualified leads",
    },
  ];

  return (
    <div className="bg-[#00BF1B] px-[10vw] py-30 flex justify-center">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 gap-12">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-[#00BF1B] border-3 border-white rounded-xl px-8 py-10 text-white flex flex-col items-start hover:shadow-lg transition-shadow"
          >
            <div className="bg-white rounded-full p-6 mb-6">{card.icon}</div>
            <h2 className="text-2xl font-bold mb-3">{card.title}</h2>
            <p className="text-white/90 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketingCards;
