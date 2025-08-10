import { useState } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="bg-white shadow-md fixed top-0 left-0 right-0 z-50"
    >
      <div className="flex justify-between items-center px-5 py-4 md:px-10">
        {/* Logo */}
        <a
          href="/"
          className="text-[#2e186a] text-2xl md:text-3xl font-bold hover:text-[#ff825c]"
        >
          TechHive
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center space-x-6 text-lg font-extralight">
          <a
            href="#About"
            className="text-[#18216d] hover:text-[#ff825c] hover:underline"
          >
            About
          </a>
          <a
            href="#mission"
            className="text-[#18216d] hover:text-[#ff825c] hover:underline"
          >
            Mission
          </a>
          <a
            href="#Product"
            className="text-[#18216d] hover:text-[#ff825c] hover:underline"
          >
            Product
          </a>
          <a
            href="#contact"
            className="bg-[#2e186a] py-2 px-6 rounded-xl text-white hover:bg-[#ff825c] transition duration-300 cursor-pointer shadow-md border border-[#ff825c] font-medium"
          >
            Contact
          </a>
        </nav>

        {/* Hamburger Menu - Mobile */}
        <button
          className="md:hidden text-2xl text-[#2e186a]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="md:hidden flex flex-col items-center bg-white shadow-md px-5 py-4 space-y-4">
          <a
            href="#About"
            className="text-[#18216d] hover:text-[#ff825c] text-lg"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </a>
          <a
            href="#mission"
            className="text-[#18216d] hover:text-[#ff825c] text-lg"
            onClick={() => setIsMenuOpen(false)}
          >
            Mission
          </a>
          <a
            href="#Product"
            className="text-[#18216d] hover:text-[#ff825c] text-lg"
            onClick={() => setIsMenuOpen(false)}
          >
            Product
          </a>
          <a
            href="#contact"
            className="bg-[#2e186a] py-2 px-6 rounded-xl text-white hover:bg-[#ff825c] transition duration-300 cursor-pointer shadow-md border border-[#ff825c] font-medium"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </motion.header>
  );
};

export default Header;
