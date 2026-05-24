import { motion, useScroll, useTransform } from "motion/react";
import { Cpu, Zap, Eye, Brain, Wifi, Shield, Gauge, Wind, Battery, Radio } from "lucide-react";
import { useRef, useState } from "react";

const innovations = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    category: "AUTONOMOUS DRIVING",
    description: "Advanced neural networks power our Level 3 autonomous driving capabilities, learning from millions of miles to keep you safe.",
    status: "In Production",
    year: "2026",
    image: "https://images.unsplash.com/photo-1665950799706-610088e8d006?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    color: "#1C69D4",
  },
  {
    icon: Battery,
    title: "Solid-State Batteries",
    category: "ENERGY STORAGE",
    description: "Revolutionary battery technology delivering 1000km range with 10-minute charging. Coming to production vehicles by 2028.",
    status: "In Development",
    year: "2028",
    image: "https://images.unsplash.com/photo-1666005334804-9f80fb0bc594?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    color: "#00D4FF",
  },
  {
    icon: Eye,
    title: "Mixed Reality HUD",
    category: "DISPLAY TECHNOLOGY",
    description: "Full windshield AR display with real-time navigation, hazard detection, and performance metrics integrated into your view.",
    status: "Prototype",
    year: "2027",
    image: "https://images.unsplash.com/photo-1615908397724-6dc711db34a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    color: "#FF6B35",
  },
  {
    icon: Wifi,
    title: "Vehicle-to-Everything",
    category: "CONNECTIVITY",
    description: "V2X communication enables your BMW to talk with other vehicles, infrastructure, and smart cities for safer driving.",
    status: "In Production",
    year: "2026",
    image: "https://images.unsplash.com/photo-1635990215146-9931957ac509?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    color: "#2D7DE8",
  },
];

const futureVision = [
  {
    icon: Zap,
    title: "Hydrogen Fuel Cells",
    description: "Zero-emission hydrogen technology with 5-minute refueling",
    progress: 65,
  },
  {
    icon: Shield,
    title: "Quantum Computing",
    description: "Next-gen processing for predictive maintenance and optimization",
    progress: 40,
  },
  {
    icon: Wind,
    title: "Active Aerodynamics",
    description: "Shape-shifting bodywork that adapts to speed and conditions",
    progress: 80,
  },
  {
    icon: Radio,
    title: "5G Integration",
    description: "Ultra-fast connectivity for OTA updates and cloud computing",
    progress: 90,
  },
];

export function Innovation() {
  const [selectedInnovation, setSelectedInnovation] = useState(0);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
      <section ref={containerRef} id="innovation" className="relative py-32 bg-gradient-to-b from-[--bmw-black] via-[--bmw-dark] to-[--bmw-black] overflow-hidden">
        {/* Animated Circuit Background */}
        <div className="absolute inset-0">
          <motion.div
              style={{ y }}
              className="absolute inset-0 opacity-10"
          >
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                      pathLength: [0, 1, 0],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 5 + i * 0.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                    className="absolute bg-[--bmw-blue]"
                    style={{
                      width: `${Math.random() * 200 + 100}px`,
                      height: "1px",
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      transform: `rotate(${Math.random() * 360}deg)`,
                    }}
                />
            ))}
          </motion.div>
        </div>

        <motion.div style={{ opacity }} className="relative max-w-7xl mx-auto px-6">
          {/* Header */}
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
                className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full text-[--bmw-accent] text-sm tracking-wider mb-6"
            >
              <Cpu className="w-4 h-4" />
              <span>INNOVATION LAB</span>
            </motion.div>

            <h2 className="text-6xl md:text-8xl text-white mb-6">
              Engineering <span className="text-[--bmw-blue] text-glow">Tomorrow</span>
            </h2>
            <p className="text-xl text-[--bmw-silver] max-w-3xl mx-auto">
              Pioneering technologies that will define the future of mobility
            </p>
          </motion.div>

          {/* Featured Innovations */}
          <div className="grid lg:grid-cols-2 gap-8 mb-20">
            {/* Preview Panel */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative rounded-lg overflow-hidden h-[600px]"
            >
              <motion.img
                  key={`img-${selectedInnovation}`}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  src={innovations[selectedInnovation].image}
                  alt={innovations[selectedInnovation].title}
                  className="w-full h-full object-cover"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[--bmw-black] via-[--bmw-black]/50 to-transparent" />

              {/* Floating Info Card */}
              <motion.div
                  key={`info-${selectedInnovation}`}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-8 left-8 right-8 glass-card rounded-lg p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: innovations[selectedInnovation].color }}
                    >
                      {(() => {
                        const Icon = innovations[selectedInnovation].icon;
                        return <Icon className="w-6 h-6 text-white" />;
                      })()}
                    </div>
                    <div>
                      <p className="text-xs text-[--bmw-silver] uppercase tracking-wider">
                        {innovations[selectedInnovation].category}
                      </p>
                      <h3 className="text-2xl text-white">
                        {innovations[selectedInnovation].title}
                      </h3>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="px-3 py-1 bg-[--bmw-blue]/20 border border-[--bmw-blue] rounded-full text-xs text-[--bmw-blue]">
                      {innovations[selectedInnovation].status}
                    </div>
                    <p className="text-xs text-[--bmw-silver] mt-1">
                      Est. {innovations[selectedInnovation].year}
                    </p>
                  </div>
                </div>

                <p className="text-[--bmw-silver]">
                  {innovations[selectedInnovation].description}
                </p>
              </motion.div>

              {/* Scan Line Effect */}
              <motion.div
                  animate={{ y: [0, 600, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[--bmw-accent] to-transparent opacity-50"
              />
            </motion.div>

            {/* Innovation List */}
            <div className="space-y-4">
              {innovations.map((innovation, index) => {
                const Icon = innovation.icon;
                const isSelected = selectedInnovation === index;

                return (
                    <motion.button
                        key={index}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setSelectedInnovation(index)}
                        whileHover={{ scale: 1.02, x: 10 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full p-6 rounded-lg border-2 text-left transition-all relative overflow-hidden ${
                            isSelected
                                ? "border-[--bmw-blue] bg-[--bmw-blue]/10"
                                : "border-white/10 hover:border-white/30"
                        }`}
                    >
                      {/* Background Glow */}
                      <div
                          className="absolute inset-0 opacity-20 transition-opacity duration-300"
                          style={{
                            background: `radial-gradient(circle at 0% 50%, ${innovation.color}, rgba(0,0,0,0) 60%)`,
                            opacity: isSelected ? 0.2 : 0,
                          }}
                      />

                      <div className="relative flex items-start gap-4">
                        <div
                            className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                                isSelected ? "bg-[--bmw-blue]" : "glass-card"
                            }`}
                        >
                          <Icon className="w-7 h-7 text-white" />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="text-xs text-[--bmw-silver] uppercase tracking-wider">
                                {innovation.category}
                              </p>
                              <h3 className="text-xl text-white mt-1">{innovation.title}</h3>
                            </div>
                            <span className="text-2xl font-light text-[--bmw-blue]">
                          {innovation.year}
                        </span>
                          </div>
                          <p className="text-sm text-[--bmw-silver] line-clamp-2">
                            {innovation.description}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                );
              })}
            </div>
          </div>

          {/* Future Vision */}
          <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-lg p-12"
          >
            <div className="text-center mb-12">
              <h3 className="text-4xl md:text-5xl text-white mb-4">
                Research & Development
              </h3>
              <p className="text-[--bmw-silver]">
                Active projects shaping the next generation of BMW
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {futureVision.map((project, index) => {
                const Icon = project.icon;

                return (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="relative"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 glass-card rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-[--bmw-blue]" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl text-white mb-1">{project.title}</h4>
                          <p className="text-sm text-[--bmw-silver]">{project.description}</p>
                        </div>
                        <span className="text-2xl text-[--bmw-accent]">{project.progress}%</span>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${project.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: index * 0.1 }}
                            className="h-full bg-gradient-to-r from-[--bmw-blue] to-[--bmw-accent] relative"
                        >
                          <motion.div
                              animate={{ x: [0, 100, 0] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-16"
          >
            <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(28,105,212,0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 bg-[--bmw-blue] text-white rounded-sm text-lg relative overflow-hidden"
            >
              <span className="relative z-10">Explore R&D Center</span>
              <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: [-200, 200] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
            </motion.button>
          </motion.div>
        </motion.div>
      </section>
  );
}