import { FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";

function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-800 px-6 md:px-20 py-16">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h1 className="text-4xl font-bold text-white">
            CRED
          </h1>

          <p className="text-zinc-400 mt-5 leading-7">
            premium fintech experience for trusted members.
          </p>

        </motion.div>

        {/* Links */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h1 className="text-xl font-bold text-white mb-5">
            company
          </h1>

          <ul className="space-y-3 text-zinc-400">

            <li className="hover:text-white duration-300 cursor-pointer">
              About
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Careers
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Blog
            </li>

          </ul>

        </motion.div>

        {/* Policies */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h1 className="text-xl font-bold text-white mb-5">
            policies
          </h1>

          <ul className="space-y-3 text-zinc-400">

            <li className="hover:text-white duration-300 cursor-pointer">
              Privacy Policy
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Terms & Conditions
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Security
            </li>

          </ul>

        </motion.div>

        {/* Social */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h1 className="text-xl font-bold text-white mb-5">
            follow us
          </h1>

          <div className="flex gap-5 text-3xl text-zinc-400">

            <FaInstagram className="hover:text-white duration-300 cursor-pointer" />

            <FaTwitter className="hover:text-white duration-300 cursor-pointer" />

            <FaYoutube className="hover:text-white duration-300 cursor-pointer" />

          </div>

        </motion.div>

      </div>

      {/* Bottom */}

      <div className="border-t border-zinc-800 mt-16 pt-8 text-center text-zinc-500">

        © 2026 CRED Clone. All rights reserved.

      </div>

    </footer>
  );
}

export default Footer;