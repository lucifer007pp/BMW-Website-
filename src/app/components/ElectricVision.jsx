import { motion } from "motion/react";
import { Battery, Zap, Leaf, ChevronRight } from "lucide-react";

export function ElectricVision() {
  const evModels = [
    {
      name: "BMW i4",
      range: "301 miles",
      power: "536 HP",
      charging: "10-80% in 31 min",
      image: "https://images.unsplash.com/photo-1666005334804-9f80fb0bc594?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      name: "BMW iX",
      range: "324 miles",
      power: "516 HP",
      charging: "10-80% in 35 min",
      image: "https://images.unsplash.com/photo-1665950799706-610088e8d006?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
  ];

  return (
      <section id="electric" className="relative py-32 bg-[--bmw-black] overflow-hidden">
        {/* Animated Electric Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(30)].map((_, i) => {
            const startY = Math.random() * 100;
            const startX = Math.random() * 100;
            const endX = Math.random() * 100;

            return (
                <motion.div
                    key={i}
                    animate={{
                      y: [`${startY}vh`, "-50px"],
                      x: [`${startX}vw`, `${endX}vw`],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 5,
                    }}
                    className="absolute w-1 h-1 bg-[--bmw-accent] rounded-full"
                    style={{
                      boxShadow: "0 0 10px var(--bmw-accent)",
                    }}
                />
            );
          })}
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-20"
          >
            <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 100 }}
                className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full text-[--bmw-accent] text-sm tracking-wider mb-4"
            >
              <Battery className="w-4 h-4" />
              <span>ELECTRIC FUTURE</span>
            </motion.div>

            <h2 className="text-6xl md:text-7xl text-white mb-6">
              The Electric <span className="text-[--bmw-accent] text-glow">Vision</span>
            </h2>
            <p className="text-xl text-[--bmw-silver] max-w-2xl mx-auto">
              Zero emissions, infinite possibilities. Experience the future of driving.
            </p>
          </motion.div>

          {/* EV Models Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {evModels.map((model, index) => (
                <motion.div
                    key={model.name}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    whileHover={{ scale: 1.02 }}
                    className="group glass-card rounded-lg overflow-hidden relative"
                >
                  {/* Glowing Border */}
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none glow-blue" />

                  <div className="relative h-64 overflow-hidden">
                    <img
                        src={model.image}
                        alt={model.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[--bmw-black] via-transparent to-transparent" />

                    {/* Electric Effect Overlay */}
                    <motion.div
                        animate={{
                          opacity: [0, 0.3, 0],
                          scale: [1, 1.5, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                        className="absolute inset-0 bg-gradient-radial from-[--bmw-accent]/30 to-transparent"
                    />
                  </div>

                  <div className="p-6 space-y-4">
                    <h3 className="text-3xl text-white">{model.name}</h3>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Battery className="w-4 h-4 text-[--bmw-accent]" />
                          <span className="text-xs text-[--bmw-silver]">Range</span>
                        </div>
                        <p className="text-white">{model.range}</p>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Zap className="w-4 h-4 text-[--bmw-accent]" />
                          <span className="text-xs text-[--bmw-silver]">Power</span>
                        </div>
                        <p className="text-white">{model.power}</p>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Leaf className="w-4 h-4 text-[--bmw-accent]" />
                          <span className="text-xs text-[--bmw-silver]">Charge</span>
                        </div>
                        <p className="text-white text-sm">{model.charging}</p>
                      </div>
                    </div>

                    <motion.button
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-2 text-[--bmw-accent] group-hover:text-white transition-colors"
                    >
                      <span>Learn More</span>
                      <ChevronRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </motion.div>
            ))}
          </div>

          {/* Battery Animation Feature */}
          <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-card rounded-lg p-12 text-center"
          >
            <h3 className="text-4xl text-white mb-8">Intelligent Charging</h3>

            {/* Animated Battery */}
            <div className="max-w-md mx-auto mb-8">
              <div className="relative w-full h-32 glass-card rounded-lg p-4 flex items-center">
                {/* Battery Shell */}
                <div className="flex-1 h-20 border-4 border-[--bmw-accent]/50 rounded-lg relative overflow-hidden">
                  {/* Charging Animation */}
                  <motion.div
                      animate={{
                        width: ["0%", "100%"],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-[--bmw-accent] to-[--bmw-blue]"
                      style={{ boxShadow: "0 0 20px var(--bmw-accent)" }}
                  />

                  {/* Charging Bolts */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="w-12 h-12 text-white" />
                  </div>
                </div>

                {/* Battery Terminal */}
                <div className="w-4 h-12 bg-[--bmw-accent]/50 rounded-r ml-2" />
              </div>

              <motion.p
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-[--bmw-accent] mt-4"
              >
                Fast Charging Active
              </motion.p>
            </div>

            <p className="text-[--bmw-silver] max-w-2xl mx-auto mb-8">
              BMW's advanced charging technology delivers up to 200km of range in just 10 minutes,
              making electric driving more convenient than ever.
            </p>

            <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,212,255,0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-[--bmw-accent] text-[--bmw-black] rounded-sm text-lg"
            >
              Discover Electric BMW
            </motion.button>
          </motion.div>
        </div>
      </section>
  );
}