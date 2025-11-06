import React, { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import rs from '../assets/images/rs.png';
import setting from '../assets/images/settings.png';
import time from '../assets/images/time.png';
import adas from '../assets/images/adas.png';

const ContactActions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {/* --- Main Section --- */}
      <div className="flex flex-col md:flex-row w-full">
        {/* Left Card (No Modal) */}
        <div
          className="flex items-center justify-center w-full md:w-1/2 bg-[#13241a] text-white py-6 cursor-pointer transition-all duration-300 hover:bg-green-300"
        >
          <FaWhatsapp className="text-3xl mr-3" />
          <span className="font-bold text-2xl">Book your free demo</span>
        </div>

        {/* Right Card (Opens Modal) */}
        <div
          onClick={openModal}
          className="flex items-center justify-center w-full md:w-1/2 bg-green-600 text-white py-8 cursor-pointer transition-all duration-300 hover:bg-[#13241a]"
        >
          <span className="font-bold text-2xl mr-3">Talk to expert</span>
          <FaWhatsapp className="text-3xl" />
        </div>
      </div>

      {/* --- Modal Section --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50  flex justify-center items-center z-50">
          <div className="flex flex-col md:flex-row w-full max-w-5xl mx-auto  overflow-hidden shadow-lg">
  {/* Left Side - Form */}
  <div className="bg-[#0C1B11] text-white p-8 md:w-1/2">
    <h2 className="text-4xl font-bold text-center mb-10">GET A CALL BACK</h2>
    <form className="space-y-2">
      <input
        type="text"
        placeholder="Your Name"
        className="w-full bg-white text-gray-800 rounded px-4 py-2 focus:outline-none border-2 border-[#00BF1B]"
      />
      <input
        type="text"
        placeholder="Company Name"
        className="w-full bg-white text-gray-800 rounded px-4 py-2 focus:outline-none  border-2 border-[#00BF1B]"
      />
      <input
        type="email"
        placeholder="Company Email"
        className="w-full bg-white text-gray-800 rounded px-4 py-2 focus:outline-none border-2 border-[#00BF1B]"
      />
      <input
        type="tel"
        placeholder="Your Phone Number"
        className="w-full bg-white text-gray-800 rounded px-4 py-2 focus:outline-none border-2 border-[#00BF1B]"
      />
      <button
        type="submit"
        className="block mt-5 text-center mx-auto text-xl  bg-[#00BF1B] hover:bg-green-600 text-white font-bold px-6 py-3 rounded-xl transition-colors duration-200"
      >
        SUBMIT
      </button>
    </form>
  </div>

  {/* Right Side - Why Choose Us */}
  <div className="bg-[#00BF1B] text-white p-8 md:w-1/2 relative">
    <button
      onClick={closeModal}
      className="absolute top-4 right-1/2 text-white text-xl hover:text-gray-200"
    >
      ✕
    </button>

    <h2 className="text-5xl font-bold leading-relaxed text-center mb-4">
      Why Businesses <br /> Choose Us
    </h2>

    <div className="grid grid-cols-2 mt-8  pt-6">
      {/* Custom Integrations */}
      <div className="flex items-center justify-center p-2 gap-2 text-center space-y-2 border-b-2 border-r-2 border-white">
        <img src={setting} alt="Custom Integrations" className="w-12 h-12" />
        <p className="font-bold text-2xl">Custom <br /> Integrations</p>
      </div>

      {/* Actionable Insights */}
      <div className="flex items-center justify-center gap-2 p-2 text-center space-y-2 border-b-2 border-white">
        <img src={adas} alt="Actionable Insights" className="w-12 h-12" />
        <p className="font-bold text-2xl">Actionable <br /> Insights</p>
      </div>

      {/* High Uptime */}
      <div className="flex items-center justify-center gap-2 p-2 text-center space-y-2 border-r-2 border-white">
        <img src={time} alt="High Uptime" className="w-12 h-12" />
        <p className="font-bold text-2xl">High <br /> Uptime</p>
      </div>

      {/* Best Price */}
      <div className="flex items-center justify-center gap-2 p-2 text-center">
        <img src={rs} alt="Best Price" className="w-12 h-12" />
        <p className="font-bold text-2xl">Best <br /> Price</p>
      </div>
    </div>
  </div>
</div>

        </div>
      )}
    </>
  );
};

export default ContactActions;
