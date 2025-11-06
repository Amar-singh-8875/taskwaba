import React from "react";
import { Link } from "react-router-dom";
import logo from '../assets/images/Whiteg.png'
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaChevronCircleRight,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      {/* Top Section */}
      <div className="bg-[#00BF1B] text-center py-16 px-[10vw]">
        <h2 className="text-3xl md:text-[42px] font-bold leading-snug max-w-7xl mx-auto">
          Get WhatsApp Solutions that are
          
            Scalable as per your Business Requirements
           
        </h2>
        <button className="mt-8 bg-white text-xl text-black font-bold rounded-md py-4 px-6 flex items-center gap-2 mx-auto hover:bg-gray-100 transition">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt="whatsapp"
            className="w-8 h-8"
          />
          Talk to expert
        </button>
      </div>

      {/* Footer Main */}
      <div className="bg-black py-8 px-[10vw]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between gap-10">
          {/* Left Section */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2 font-extrabold ">
              <img
                src={logo}
                alt="WABA Logo"
                className="w-40 h-12 "
              />
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              <Link
                to="#"
                className="bg-[#00BF1B] p-3 rounded-full hover:bg-green-500 transition"
              >
                <FaInstagram className="text-white" />
              </Link>
              <Link
                to="#"
                className="bg-[#00BF1B] p-3 rounded-full hover:bg-green-500 transition"
              >
                <FaFacebookF className="text-white" />
              </Link>
              <Link
                to="#"
                className="bg-[#00BF1B] p-3 rounded-full hover:bg-green-500 transition"
              >
                <FaLinkedinIn className="text-white" />
              </Link>
            </div>
          </div>

          {/* Center Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-white text-sm">
            <ul className="space-y-4">
              <li>
                <Link to="/broadcasts" className="font-bold" >
                <FaChevronCircleRight className="inline mr-1"/>  Broadcasts
                </Link>
              </li>
              <li>
                <Link to="/chatbots" className="font-bold" >
                 <FaChevronCircleRight className="inline mr-1"/> Chatbots
                </Link>
              </li>
              <li>
                <Link to="/shared-inbox" className="font-bold" >
                 <FaChevronCircleRight className="inline mr-1"/> Team Shared Inbox
                </Link>
              </li>
              <li>
                <Link to="/integrations" className="font-bold" >
                 <FaChevronCircleRight className="inline mr-1"/> Integrations
                </Link>
              </li>
            </ul>
            <ul className="space-y-4">
              <li>
                <Link to="/about" className="font-bold" >
                  <FaChevronCircleRight className="inline mr-1"/> About
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="font-bold" >
                 <FaChevronCircleRight className="inline mr-1"/> Pricing
                </Link>
              </li>
              <li>
                <Link to="/book-demo" className="font-bold" >
                <FaChevronCircleRight className="inline mr-1"/>  Book a demo
                </Link>
              </li>
              <li>
                <Link to="/login" className="font-bold" >
                <FaChevronCircleRight className="inline mr-1"/>  Login
                </Link>
              </li>
            </ul>
            <ul className="space-y-4">
              <li>
                <Link to="/partner" className="font-bold" >
                <FaChevronCircleRight className="inline mr-1"/>  Partner
                </Link>
              </li>
              <li>
                <Link to="/contact" className="font-bold" >
                 <FaChevronCircleRight className="inline mr-1"/> Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="font-bold" >
                 <FaChevronCircleRight className="inline mr-1"/> Privacy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="font-bold" >
                 <FaChevronCircleRight className="inline mr-1"/> Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Right Section */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold bg-green-700 text-white py-2 px-6 text-center">
              Contact Us
            </h3>
            <div className="flex items-center gap-3 text-white">
              <FaEnvelope className="text-white" />
              <span>info@wabaconnect.com</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <FaPhoneAlt className="text-white" />
              <span>+91 7991358888</span>
            </div>

            <div className="flex mt-4 gap-2">
              <input
                type="email"
                placeholder="Email"
                className="px-4 py-2 rounded  bg-white text-black w-full"
              />
              <button className="bg-green-600 px-4 rounded hover:bg-green-500 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center bg-[#00BF1B] text-sm mt-10 py-3">
          © WABA Connect. All rights reserved.
        </div>
    </footer>
  );
};

export default Footer;
