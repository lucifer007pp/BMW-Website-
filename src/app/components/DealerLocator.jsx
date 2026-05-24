import { motion } from "motion/react";
import { MapPin, Search, Phone, Clock, Navigation } from "lucide-react";
import { useState } from "react";

export function DealerLocator() {
  const [searchQuery, setSearchQuery] = useState("");

  const dealers = [
    {
      name: "BMW of Manhattan",
      address: "555 W 57th St, New York, NY 10019",
      phone: "(212) 555-0100",
      hours: "Mon-Sat: 9AM-8PM",
      distance: "2.3 miles",
    },
    {
      name: "BMW of Brooklyn",
      address: "200 Hamilton Ave, Brooklyn, NY 11231",
      phone: "(718) 555-0200",
      hours: "Mon-Sat: 9AM-7PM",
      distance: "5.7 miles",
    },
    {
      name: "BMW of Queens",
      address: "186-02 Northern Blvd, Queens, NY 11358",
      phone: "(718) 555-0300",
      hours: "Mon-Sat: 9AM-8PM",
      distance: "8.1 miles",
    },
  ];

  return (
      <section className="relative py-32 bg-[--bmw-black] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
          >
            <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 100 }}
                className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full text-[--bmw-accent] text-sm tracking-wider mb-4"
            >
              <MapPin className="w-4 h-4" />
              <span>FIND A DEALER</span>
            </motion.div>

            <h2 className="text-6xl md:text-7xl text-white mb-6">
              Visit Your Nearest <span className="text-[--bmw-blue]">BMW Center</span>
            </h2>
            <p className="text-xl text-[--bmw-silver] max-w-2xl mx-auto">
              Experience BMW excellence at an authorized dealer near you
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Map Placeholder */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="glass-card rounded-lg overflow-hidden"
            >
              <div className="relative h-[600px] bg-gradient-to-br from-[--bmw-dark] to-[--bmw-gray]">
                {/* Map Grid */}
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `
                    linear-gradient(rgba(28, 105, 212, 0.3) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(28, 105, 212, 0.3) 1px, transparent 1px)
                  `,
                      backgroundSize: "50px 50px",
                    }}
                />

                {/* Dealer Pins */}
                {dealers.map((dealer, index) => (
                    <motion.div
                        key={dealer.name}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: index * 0.2, type: "spring", stiffness: 200 }}
                        className="absolute"
                        style={{
                          top: `${25 + index * 20}%`,
                          left: `${30 + index * 15}%`,
                        }}
                    >
                      <motion.div
                          animate={{ y: [0, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                          className="relative"
                      >
                        <MapPin className="w-8 h-8 text-[--bmw-blue] drop-shadow-lg" />
                        <motion.div
                            animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
                            transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                            className="absolute inset-0 bg-[--bmw-blue] rounded-full blur-md"
                        />
                      </motion.div>
                    </motion.div>
                ))}

                {/* Map Controls */}
                <div className="absolute bottom-4 right-4 space-y-2">
                  <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 glass-card rounded-sm flex items-center justify-center text-white"
                  >
                    <Navigation className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Dealer List */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
            >
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[--bmw-silver]" />
                <input
                    type="text"
                    placeholder="Enter ZIP code or city"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 glass-card rounded-lg text-white placeholder:text-[--bmw-silver] focus:outline-none focus:ring-2 focus:ring-[--bmw-blue]"
                />
              </div>

              {/* Dealer Cards */}
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {dealers.map((dealer, index) => (
                    <motion.div
                        key={dealer.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        whileHover={{ scale: 1.02 }}
                        className="glass-card rounded-lg p-6 cursor-pointer group"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl text-white mb-1 group-hover:text-[--bmw-blue] transition-colors">
                            {dealer.name}
                          </h3>
                          <p className="text-sm text-[--bmw-silver]">{dealer.distance} away</p>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="px-4 py-2 bg-[--bmw-blue] text-white rounded-sm text-sm"
                        >
                          Get Directions
                        </motion.button>
                      </div>

                      <div className="space-y-2 text-sm text-[--bmw-silver]">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <p>{dealer.address}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 flex-shrink-0" />
                          <p>{dealer.phone}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 flex-shrink-0" />
                          <p>{dealer.hours}</p>
                        </div>
                      </div>
                    </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
  );
}