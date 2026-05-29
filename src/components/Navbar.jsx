import { useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">

      <div className="flex justify-between items-center px-6 md:px-16 py-5">

        {/* Logo */}

        <h1 className="text-3xl font-bold text-white tracking-widest">
          CRED
        </h1>

        {/* Desktop Menu */}

        <ul className="hidden md:flex gap-10 text-zinc-300 font-medium">

          <li className="hover:text-white duration-300 cursor-pointer">
            Features
          </li>

          <li className="hover:text-white duration-300 cursor-pointer">
            Security
          </li>

          <li className="hover:text-white duration-300 cursor-pointer">
            Reviews
          </li>

          <li className="hover:text-white duration-300 cursor-pointer">
            About
          </li>

        </ul>

        {/* Desktop Button */}

        <button className="hidden md:block bg-white text-black px-6 py-3 rounded-full font-bold hover:scale-105 duration-300">
          Download App
        </button>

        {/* Mobile Icon */}

        <div
          className="md:hidden text-white text-3xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          {menuOpen ? <FaTimes /> : <FaBars />}

        </div>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (

        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-t border-zinc-800 px-6 py-10"
        >

          <ul className="flex flex-col gap-8 text-zinc-300 text-lg">

            <li className="hover:text-white duration-300 cursor-pointer">
              Features
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Security
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Reviews
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              About
            </li>

          </ul>

          <button className="mt-10 w-full bg-white text-black py-4 rounded-full font-bold">
            Download App
          </button>

        </motion.div>

      )}

    </nav>
  );
}

export default Navbar;