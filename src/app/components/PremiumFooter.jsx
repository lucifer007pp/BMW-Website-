import { motion } from "motion/react";
import { Facebook, Instagram, Twitter, Youtube, Mail } from "lucide-react";

export function PremiumFooter() {
  const links = {
    models: ["M Series", "X Models", "i Electric", "Sedan", "Coupe"],
    company: ["About BMW", "Careers", "Innovation", "Sustainability"],
    support: ["Find a Dealer", "Contact", "Service", "Financial Services"],
  };

  return (
      <footer className="relative bg-[--bmw-black] pt-20 pb-8 overflow-hidden">
        {/* Subtle Grid Background */}
        <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `
            linear-gradient(rgba(28, 105, 212, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(28, 105, 212, 0.3) 1px, transparent 1px)
          `,
              backgroundSize: "100px 100px",
            }}
        />

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Newsletter Section */}
          <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-card rounded-lg p-12 mb-16 text-center"
          >
            <h3 className="text-3xl text-white mb-4">Stay Updated</h3>
            <p className="text-[--bmw-silver] mb-6">
              Subscribe to receive the latest BMW news and exclusive offers
            </p>

            <div className="flex max-w-md mx-auto gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[--bmw-silver]" />
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-3 glass-card rounded-sm text-white placeholder:text-[--bmw-silver] focus:outline-none focus:ring-2 focus:ring-[--bmw-blue]"
                />
              </div>
              <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(28,105,212,0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-[--bmw-blue] text-white rounded-sm"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>

          {/* Main Footer Content */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
            {/* BMW Logo & Description */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="col-span-2 md:col-span-1"
            >
              {/* BMW Roundel */}
              <div className="w-16 h-16 rounded-full border-2 border-white overflow-hidden mb-4">
                <div className="relative w-full h-full">
                  <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[--bmw-blue]" />
                  <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-white" />
                  <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-white" />
                  <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[--bmw-blue]" />
                </div>
              </div>

              <p className="text-3xl text-white mb-4 tracking-[0.2em]">BMW</p>
              <p className="text-[--bmw-silver] text-sm mb-6 leading-relaxed">
                The Ultimate Driving Machine. Experience sheer driving pleasure.
              </p>

              {/* Social Media */}
              <div className="flex gap-3">
                {[
                  { Icon: Facebook, href: "#" },
                  { Icon: Instagram, href: "#" },
                  { Icon: Twitter, href: "#" },
                  { Icon: Youtube, href: "#" },
                ].map(({ Icon, href }, index) => (
                    <motion.a
                        key={index}
                        href={href}
                        whileHover={{ scale: 1.2, backgroundColor: "var(--bmw-blue)" }}
                        whileTap={{ scale: 0.9 }}
                        className="w-10 h-10 glass-card rounded-full flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Links Columns */}
            {Object.entries(links).map(([category, items], categoryIndex) => (
                <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
                >
                  <h4 className="text-white mb-6 capitalize tracking-wider">{category}</h4>
                  <ul className="space-y-3">
                    {items.map((item, index) => (
                        <li key={index}>
                          <motion.a
                              href="#"
                              whileHover={{ x: 5, color: "var(--bmw-blue)" }}
                              className="text-[--bmw-silver] text-sm transition-colors inline-block"
                          >
                            {item}
                          </motion.a>
                        </li>
                    ))}
                  </ul>
                </motion.div>
            ))}
          </div>

          {/* Bottom Bar */}
          <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[--bmw-silver] text-sm"
          >
            <p>&copy; 2026 BMW Group. All rights reserved.</p>

            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Use
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Legal Notice
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Cookie Settings
              </a>
            </div>
          </motion.div>
        </div>
      </footer>
  );
}