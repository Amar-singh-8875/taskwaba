import React from "react";
import engage from '../assets/images/engage.png'
import chatbot from '../assets/images/chatbot.png'
import ctwa from '../assets/images/ctwa.png'
import waba1 from '../assets/images/waba1.png'
import { FaWhatsapp } from "react-icons/fa";

const FeaturesSection = () => {
  return (
    <div className="bg-[#f2f0f0] w-full py-16 space-y-20">
      {/* Section 1 - Run Broadcasts */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 px-6">
        {/* Left - Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={engage} // dummy image path
            alt="Run Broadcasts"
            className="w-full max-w-sm md:max-w-md object-contain"
          />
        </div>

        {/* Right - Content */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-[40px] font-bold  mb-4">
            Run Broadcasts
          </h2>
          <ul className="list-disc list-inside  space-y-2 mb-6">
            <li>
              Drive campaigns and boost engagement with personalized WhatsApp
              messages.
            </li>
            <li>
              Tag, categorize, and target contacts in personalized ways.
            </li>
            <li>
              Cultivate lasting relationships by engaging your audience on
              WhatsApp.
            </li>
          </ul>
          <button className="flex items-center gap-2 border border-green-500 text-green-600 px-5 py-2 rounded-md font-medium hover:bg-green-500 hover:text-white transition">
             <FaWhatsapp size={20}/>
            Get Started
          </button>
        </div>
      </div>

      {/* Section 2 - Setup Chatbots */}
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10 px-6">
        {/* Left - Content */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-[40px] font-bold mb-4">
            Setup Chatbots
          </h2>
          <ul className="list-disc list-inside  space-y-2 mb-6">
            <li>
              Develop no-code chatbots for immediate responses to common
              inquiries.
            </li>
            <li>
              Streamline mass communication and personalize responses with
              automation.
            </li>
            <li>
              Increase sales by directly converting customer communications
              through WhatsApp.
            </li>
          </ul>
          <button className="flex items-center gap-2 border border-green-500 text-green-600 px-5 py-2 rounded-md font-medium hover:bg-green-500 hover:text-white transition">
           <FaWhatsapp size={20}/>
            Get Started
          </button>
        </div>

        {/* Right - Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={chatbot} // dummy image path
            alt="Setup Chatbots"
            className="w-full max-w-sm md:max-w-md object-contain"
          />
        </div>
      </div>
      {/* Section 3 - Run Broadcasts */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 px-6">
        {/* Left - Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={ctwa} // dummy image path
            alt="Click to Whatsapp Ads"
            className="w-full max-w-sm md:max-w-md object-contain"
          />
        </div>

        {/* Right - Content */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-[40px] font-bold  mb-4">
          Click to Whatsapp Ads
          </h2>
          <ul className=" list-inside space-y-2 mb-6">
            <li>
              Boost your business with Click-to-WhatsApp Ads. Engage potential customers on their preferred platform.
            </li>
            <li>
              Setup (CTWA) Click-to-WhatsApp ads across Facebook and Instagram, prompting users to initiate conversations with your brand.
            </li>
            <li>
             Enhance WhatsApp Conversion Rates Boost customer interaction and conversion rates by leveraging WhatsApp’s direct messaging capabilities.
            </li>
          </ul>
          <button className="flex items-center gap-2 border border-green-500 text-green-600 px-5 py-2 rounded-md font-medium hover:bg-green-500 hover:text-white transition">
             <FaWhatsapp size={20}/>
            Get Started
          </button>
        </div>
      </div>

      {/* Section 4 - Setup Chatbots */}
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10 px-6">
        {/* Left - Content */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-[40px] font-bold  mb-4">
            Setup WhatsApp Catalog
          </h2>
          <ul className="list-disc list-inside  space-y-2 mb-6">
            <li>
              Develop no-code chatbots for immediate responses to common
              inquiries.
            </li>
            <li>
              Streamline mass communication and personalize responses with
              automation.
            </li>
            <li>
              Increase sales by directly converting customer communications
              through WhatsApp.
            </li>
          </ul>
          <button className="flex items-center gap-2 border border-green-500 text-green-600 px-5 py-2 rounded-md font-medium hover:bg-green-500 hover:text-white transition">
           <FaWhatsapp size={20}/>
            Get Started
          </button>
        </div>

        {/* Right - Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={waba1} // dummy image path
            alt="Setup Chatbots"
            className="w-full max-w-sm md:max-w-md object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
