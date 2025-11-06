import { Check, CheckSquare, MessageCircle } from "lucide-react";
import wabahero from '../assets/images/wabahero.png'
import wlogo from '../assets/images/logowhatsapp.svg'

export default function Hero() {
  return (
    <section className="bg-gradient-to-r mt-20 from-[#E7FAFF] to-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-6 lg:px-12 gap-10">
        
        {/* LEFT CONTENT */}
        <div className="flex-1 space-y-6 text-center md:text-left">
          <span className="text-green-600 font-bold">
            Official WhatsApp Business APIs
          </span>

          <h1 className="text-5xl md:text-4xl  font-extrabold text-gray-900 leading-tight">
            Grow your business with{" "}
            <img src={wlogo} alt="" />
            {/* <span className="text-green-600">WhatsApp</span>{" "}
            <span className="font-normal">Business</span> */}
          </h1>

          <p className="text-gray-600 max-w-xl mx-auto font-semibold md:mx-0">
            Simplified WhatsApp Business API Platform. Integrate Chatbot,
            Automate messages, and activate your account in just 5–10 minutes.
          </p>

          {/* Feature List */}
          <ul className="space-y-2 text-left">
            {[
              "Broadcast Promotional offers that get 90%+ open rates",
              "Automate your marketing, sales and support.",
              "Easily integrate any application",
              "Automate Replies with Chatbots",
              "Team Inbox for Conversations",
              "Green Tick Verification",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckSquare className="text-green-600 mt-1 flex-shrink-0" size={20} />
                <span className="font-bold text-lg">{item}</span>
              </li>
            ))}
          </ul>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
            <button className="flex items-center justify-center gap-2 bg-[#00BF1B] hover:bg-green-700 text-white text-lg font-bold px-6 py-3 rounded-md transition">
              <MessageCircle size={20} />
              Free 7 Day Trial
            </button>
            <button className="border border-gray-800 text-gray-900 text-lg font-bold px-6 py-3 rounded-md hover:bg-gray-50 transition">
              Contact Sales
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 flex justify-center">
          <img
            src={wabahero} // 👈 replace with your actual image path (e.g. /assets/hero-illustration.png)
            alt="WhatsApp Business Growth Illustration"
            className="w-full max-w-lg object-contain"
          />
        </div>
      </div>
    </section>
  );
}
