import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPinterest,
  FaYoutube,
  FaTiktok,
  FaSnapchatGhost,
} from "react-icons/fa";
import { SiWhatsapp } from "react-icons/si";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <FaFacebookF />,
      color: "hover:text-blue-600",
      bg: "hover:bg-blue-100",
      label: "Facebook",
    },
    {
      icon: <FaTwitter />,
      color: "hover:text-sky-500",
      bg: "hover:bg-sky-100",
      label: "Twitter",
    },
    {
      icon: <FaInstagram />,
      color: "hover:text-pink-600",
      bg: "hover:bg-pink-100",
      label: "Instagram",
    },
    {
      icon: <FaLinkedinIn />,
      color: "hover:text-blue-700",
      bg: "hover:bg-blue-100",
      label: "LinkedIn",
    },
    {
      icon: <FaPinterest />,
      color: "hover:text-red-600",
      bg: "hover:bg-red-100",
      label: "Pinterest",
    },
    {
      icon: <FaYoutube />,
      color: "hover:text-red-600",
      bg: "hover:bg-red-100",
      label: "YouTube",
    },
    {
      icon: <FaTiktok />,
      color: "hover:text-black",
      bg: "hover:bg-gray-100",
      label: "TikTok",
    },
    {
      icon: <FaSnapchatGhost />,
      color: "hover:text-yellow-400",
      bg: "hover:bg-yellow-100",
      label: "Snapchat",
    },
    {
      icon: <SiWhatsapp />,
      color: "hover:text-green-600",
      bg: "hover:bg-green-100",
      label: "WhatsApp",
    },
  ];

  const footerLinks = {
    Shop: [
      { name: "All Products", href: "/products" },
      { name: "New Arrivals", href: "/new-arrivals" },
      { name: "Best Sellers", href: "/best-sellers" },
      { name: "Sale", href: "/sale" },
      { name: "Gift Cards", href: "/gift-cards" },
    ],
    Help: [
      { name: "Customer Service", href: "/help" },
      { name: "Track Your Order", href: "/track-order" },
      { name: "Returns & Exchanges", href: "/returns" },
      { name: "Shipping Info", href: "/shipping" },
      { name: "FAQs", href: "/faq" },
    ],
    About: [
      { name: "Our Story", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Press", href: "/press" },
      { name: "Sustainability", href: "/sustainability" },
      { name: "Blog", href: "/blog" },
    ],
    Legal: [
      { name: "Terms of Service", href: "/terms" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Cookie Policy", href: "/cookies" },
      { name: "Accessibility", href: "/accessibility" },
      { name: "Sitemap", href: "/sitemap" },
    ],
  };

  const paymentMethods = [
    "visa",
    "mastercard",
    "amex",
    "paypal",
    "apple-pay",
    "google-pay",
    "klarna",
  ];

  return (
    <footer className="relative bg-gradient-to-b from-slate-900 to-gray-900 text-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-purple-600/10 to-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-cyan-600/10 to-emerald-600/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-transparent via-black/20 to-black/40" />
      </div>

      {/* Main footer content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Newsletter section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-2 mb-4">
              <span className="text-4xl">✨</span>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Join Our Fashion Journey
              </h3>
              <span className="text-4xl">✨</span>
            </div>
            <p className="text-gray-300 mb-8 text-lg">
              Subscribe to get exclusive offers, style tips, and first access to
              new collections
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
              >
                Subscribe
              </button>
            </form>
            <p className="text-gray-400 text-sm mt-4">
              By subscribing, you agree to our Privacy Policy and consent to
              receive updates.
            </p>
          </div>
        </motion.div>

        {/* Main footer columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <span className="text-2xl font-bold">🛍️</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  StyleHub
                </h2>
                <p className="text-gray-400 text-sm">Redefining Fashion</p>
              </div>
            </div>
            <p className="text-gray-300 mb-8 max-w-md">
              We're committed to bringing you the latest trends, sustainable
              fashion, and unparalleled customer experience. Shop with
              confidence and style.
            </p>

            {/* Social links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Connect With Us</h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-xl transition-all duration-300 ${social.color} ${social.bg} border border-white/10 hover:border-transparent`}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links], colIndex) => (
            <motion.div
              key={category}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, delay: 0.2 + colIndex * 0.1 }}
            >
              <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" />
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        →
                      </span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mb-8" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Payment methods */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <span className="text-gray-400 text-sm">Secure payments:</span>
            <div className="flex flex-wrap gap-2">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className="cursor-pointer px-5 h-8 rounded bg-white/5 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-white transition-colors duration-300"
                >
                  <span className="text-xs font-bold uppercase">{method}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center md:text-right"
          >
            <p className="text-gray-400">
              © {currentYear} ShirtStyle. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm mt-1">
              Designed by mr reaksa ❤️ for fashion lovers worldwide
            </p>
          </motion.div>
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                icon: "🚚",
                title: "Free Shipping",
                desc: "On orders over $50",
              },
              {
                icon: "🔄",
                title: "30-Day Returns",
                desc: "Easy & hassle-free",
              },
              {
                icon: "🔒",
                title: "Secure Shopping",
                desc: "256-bit encryption",
              },
              {
                icon: "🌟",
                title: "5-Star Support",
                desc: "24/7 customer care",
              },
            ].map((badge, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-500/30 transition-all duration-300"
              >
                <div className="text-3xl mb-2">{badge.icon}</div>
                <h4 className="font-semibold mb-1">{badge.title}</h4>
                <p className="text-gray-400 text-sm">{badge.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Back to top */}
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          whileHover={{ y: -5 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-2xl flex items-center justify-center text-white hover:shadow-cyan-500/30 transition-all duration-300 z-50"
          aria-label="Back to top"
        >
          <span className="text-xl">↑</span>
        </motion.button>
      </div>

      {/* Wave separator */}
      <div className="absolute top-0 left-0 right-0 transform -translate-y-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          className="w-full h-20"
        >
          <path
            fill="#0f172a"
            fillOpacity="1"
            d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,181.3C1248,181,1344,139,1392,117.3L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          ></path>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
