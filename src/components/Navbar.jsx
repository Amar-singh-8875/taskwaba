import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "../assets/images/wabalogo.svg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollDirection, setScrollDirection] = useState("up");
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isFeatureOpen, setIsFeatureOpen] = useState(false); // dropdown toggle

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY) {
        setScrollDirection("down");
      } else {
        setScrollDirection("up");
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50  ${
        scrollDirection === "up"
          ? "bg-gradient-to-r from-[#E7FAFF] to-white"
          : "bg-white "
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Logo */}
        <div>
          <img src={logo} alt="WABA Logo" className="w-40 h-15" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-12 relative">
          {/* Features Dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setIsFeatureOpen(true)}
            onMouseLeave={() => setIsFeatureOpen(false)}
          >
            <button className="font-semibold flex items-center gap-1 hover:text-green-700">
              Features
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  isFeatureOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute top-full left-0 bg-white shadow-lg rounded-md py-3 w-48 transition-all duration-200 ${
                isFeatureOpen
                  ? "opacity-100 visible translate-y-1"
                  : "opacity-0 invisible -translate-y-2"
              }`}
            >
              <Link
                to="/broadcasts"
                className="block px-5 py-2 text-gray-800 hover:bg-green-100 hover:text-green-700"
              >
                Broadcasts
              </Link>
              <Link
                to="/chatbots"
                className="block px-5 py-2 text-gray-800 hover:bg-green-100 hover:text-green-700"
              >
                Chatbots
              </Link>
              <Link
                to="/shared-inbox"
                className="block px-5 py-2 text-gray-800 hover:bg-green-100 hover:text-green-700"
              >
                Shared Inbox
              </Link>
              <Link
                to="/automation"
                className="block px-5 py-2 text-gray-800 hover:bg-green-100 hover:text-green-700"
              >
                Automation
              </Link>
            </div>
          </div>

          <Link to="/integrations" className="font-semibold hover:text-green-700">
            Integrations
          </Link>
          <Link to="/pricing" className="font-semibold hover:text-green-700">
            Pricing
          </Link>
          <Link to="/partner" className="font-semibold hover:text-green-700">
            Partner
          </Link>
          <Link to="/blog" className="font-semibold hover:text-green-700">
            Blog
          </Link>
          <Link to="/contact" className="font-semibold hover:text-green-700">
            Contact
          </Link>
        </div>

        {/* Buttons */}
        <div className="hidden md:flex gap-6">
          <button className="border-2 border-green-500 bg-green-500 text-white font-semibold px-5 py-2 rounded-md hover:bg-white hover:text-green-500 transition">
            Book Demo
          </button>
          <button className="border-2 border-green-500 text-green-500 font-medium px-5 py-2 rounded-md hover:bg-green-500 hover:text-white transition">
            Login
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-green-600">
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 space-y-3">
          {/* Features Dropdown for mobile */}
          <div>
            <button
              onClick={() => setIsFeatureOpen(!isFeatureOpen)}
              className="w-full flex justify-between items-center text-green-700 font-medium"
            >
              Features
              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${
                  isFeatureOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isFeatureOpen && (
              <div className="pl-4 mt-2 space-y-2">
                <Link to="/broadcasts" className="block text-gray-700">
                  Broadcasts
                </Link>
                <Link to="/chatbots" className="block text-gray-700">
                  Chatbots
                </Link>
                <Link to="/shared-inbox" className="block text-gray-700">
                  Shared Inbox
                </Link>
                <Link to="/automation" className="block text-gray-700">
                  Automation
                </Link>
              </div>
            )}
          </div>

          <Link to="/integrations" className="block text-gray-800 hover:text-green-700">
            Integrations
          </Link>
          <Link to="/pricing" className="block text-gray-800 hover:text-green-700">
            Pricing
          </Link>
          <Link to="/partner" className="block text-gray-800 hover:text-green-700">
            Partner
          </Link>
          <Link to="/blog" className="block text-gray-800 hover:text-green-700">
            Blog
          </Link>
          <Link to="/contact" className="block text-gray-800 hover:text-green-700">
            Contact
          </Link>

          <div className="pt-3 flex flex-col gap-2">
            <button className="bg-green-600 text-white font-semibold px-5 py-2 rounded-md">
              Book Demo
            </button>
            <button className="border border-green-600 text-green-600 font-medium px-5 py-2 rounded-md">
              Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
