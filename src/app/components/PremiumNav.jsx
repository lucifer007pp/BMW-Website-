import { motion, useScroll, useTransform } from "motion/react";
import { Search, User, Menu, X } from "lucide-react";
import { useState } from "react";

export function PremiumNav({ currentPage, onPageChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();

  const navOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const logoScale = useTransform(scrollY, [0, 100], [1.2, 1]);

  return (
      <motion.nav className="fixed top-0 left-0 right-0 z-50">
        {/* Glass Background */}
        <motion.div
            style={{ opacity: navOpacity }}
            className="absolute inset-0 glass-card"
        />

        <div className="relative max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* BMW Logo */}
            <motion.button
                onClick={() => {
                  onPageChange("home");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                style={{ scale: logoScale }}
                className="flex items-center gap-3 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
              {/* BMW Roundel */}
              <div className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[--bmw-blue]" />
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-white" />
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-white" />
                <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[--bmw-blue]" />
              </div>
              <span className="text-2xl tracking-[0.2em] text-white">BMW</span>
            </motion.button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {["Models", "Electric", "Innovation", "Technology", "Experience"].map((item, index) => (
                  <motion.a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      onClick={(e) => {
                        if (currentPage !== "home") {
                          e.preventDefault();
                          onPageChange("home");
                          setTimeout(() => {
                            document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
                          }, 100);
                        }
                      }}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -2 }}
                      className="relative text-white/80 hover:text-white transition-colors group"
                  >
                    {item}
                    <motion.span
                        className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[--bmw-blue] group-hover:w-full transition-all duration-300"
                    />
                  </motion.a>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <motion.button
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-full transition-colors"
              >
                <Search className="w-5 h-5 text-white" />
              </motion.button>

              <motion.button
                  onClick={() => {
                    onPageChange(currentPage === "home" ? "profile" : "home");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 rounded-full transition-colors ${
                      currentPage === "profile" ? "bg-[--bmw-blue]" : ""
                  }`}
                  title={currentPage === "home" ? "View Profile" : "Back to Home"}
              >
                <User className="w-5 h-5 text-white" />
              </motion.button>

              {/* Configure Button */}
              <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(28,105,212,0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  className="hidden md:block px-6 py-2 bg-[--bmw-blue] text-white rounded-sm relative overflow-hidden"
              >
                <span className="relative z-10">Build Yours</span>
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: [-200, 200] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                />
              </motion.button>

              {/* Mobile Menu Toggle */}
              <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(!isOpen)}
                  className="lg:hidden p-2"
              >
                {isOpen ? (
                    <X className="w-6 h-6 text-white" />
                ) : (
                    <Menu className="w-6 h-6 text-white" />
                )}
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
              <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="lg:hidden mt-6 space-y-4 pb-4"
              >
                {["Models", "Electric", "Innovation", "Technology", "Experience"].map((item, index) => (
                    <motion.a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setIsOpen(false)}
                        className="block text-white/80 hover:text-white py-2 transition-colors"
                    >
                      {item}
                    </motion.a>
                ))}
                <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="w-full px-6 py-3 bg-[--bmw-blue] text-white rounded-sm"
                >
                  Build Yours
                </motion.button>
              </motion.div>
          )}
        </div>
      </motion.nav>
  );
}