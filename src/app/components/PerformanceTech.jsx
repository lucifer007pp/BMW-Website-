import { motion, useScroll, useTransform, useInView } from "motion/react";
import { Cpu, Zap, Gauge, Shield, Radio, Wind } from "lucide-react";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ value, suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

      setCount(Math.floor(progress * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value, duration]);

  return (
      <div ref={ref} className="text-6xl md:text-8xl text-white">
        {count}
        <span className="text-[--bmw-accent]">{suffix}</span>
      </div>
  );
}

export function PerformanceTech() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const stats = [
    { icon: Zap, value: 503, suffix: " HP", label: "Peak Power" },
    { icon: Gauge, value: 3, suffix: ".4s", label: "0-60 MPH" },
    { icon: Wind, value: 180, suffix: " MPH", label: "Top Speed" },
  ];

  const technologies = [
    {
      icon: Cpu,
      title: "M TwinPower Turbo",
      description: "Advanced twin-turbocharged engine delivering unmatched power and efficiency",
    },
    {
      icon: Shield,
      title: "Active M Differential",
      description: "Intelligent torque distribution for maximum traction and cornering stability",
    },
    {
      icon: Radio,
      title: "BMW Live Cockpit",
      description: "Fully digital display with heads-up display and gesture control",
    },
  ];

  return (
      <section
          ref={containerRef}
          id="technology"
          className="relative py-32 bg-gradient-to-b from-[--bmw-dark] via-[--bmw-black] to-[--bmw-dark] overflow-hidden"
      >
        {/* Parallax Background Lines */}
        <motion.div style={{ y }} className="absolute inset-0 opacity-10">
          {[...Array(10)].map((_, i) => (
              <motion.div
                  key={i}
                  animate={{
                    scaleX: [1, 1.5, 1],
                    opacity: [0.1, 0.3, 0.1],
                  }}
                  transition={{
                    duration: 5,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                  className="absolute h-px bg-gradient-to-r from-transparent via-[--bmw-blue] to-transparent"
                  style={{ top: `${i * 10}%`, width: "100%" }}
              />
          ))}
        </motion.div>

        <motion.div style={{ opacity }} className="relative max-w-7xl mx-auto px-6">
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
              <Cpu className="w-4 h-4" />
              <span>PERFORMANCE & TECHNOLOGY</span>
            </motion.div>

            <h2 className="text-6xl md:text-7xl text-white mb-6">
              Engineering <span className="text-[--bmw-blue] text-glow">Excellence</span>
            </h2>
            <p className="text-xl text-[--bmw-silver] max-w-2xl mx-auto">
              Precision-engineered performance meets cutting-edge technology
            </p>
          </motion.div>

          {/* Animated Stats */}
          <div className="grid md:grid-cols-3 gap-12 mb-20">
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    className="text-center group"
                >
                  <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="inline-flex items-center justify-center w-20 h-20 mb-6 glass-card rounded-full"
                  >
                    <stat.icon className="w-10 h-10 text-[--bmw-blue]" />
                  </motion.div>

                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />

                  <p className="text-xl text-[--bmw-silver] mt-4">{stat.label}</p>

                  {/* Speed Indicator */}
                  <motion.div
                      className="mt-6 h-1 bg-white/10 rounded-full overflow-hidden"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.5, duration: 1 }}
                  >
                    <motion.div
                        className="h-full bg-gradient-to-r from-[--bmw-blue] to-[--bmw-accent]"
                        initial={{ x: "-100%" }}
                        whileInView={{ x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + 0.7, duration: 1.5 }}
                    />
                  </motion.div>
                </motion.div>
            ))}
          </div>

          {/* Technology Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {technologies.map((tech, index) => (
                <motion.div
                    key={tech.title}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15, duration: 0.8 }}
                    whileHover={{ y: -10 }}
                    className="glass-card rounded-lg p-8 group relative overflow-hidden"
                >
                  {/* Hover Glow */}
                  <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-[--bmw-blue]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.5 }}
                  />

                  <div className="relative z-10">
                    <tech.icon className="w-12 h-12 text-[--bmw-blue] mb-6" />
                    <h3 className="text-2xl text-white mb-4">{tech.title}</h3>
                    <p className="text-[--bmw-silver] leading-relaxed">{tech.description}</p>
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[--bmw-blue]/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
            ))}
          </div>

          {/* Performance Visualization */}
          <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative glass-card rounded-lg p-12 overflow-hidden"
          >
            {/* Animated Circuit Lines */}
            <div className="absolute inset-0 opacity-20">
              {[...Array(15)].map((_, i) => (
                  <motion.div
                      key={i}
                      animate={{
                        pathLength: [0, 1],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 3,
                        delay: i * 0.2,
                        repeat: Infinity,
                      }}
                      className="absolute bg-[--bmw-accent]"
                      style={{
                        width: `${Math.random() * 100}%`,
                        height: "2px",
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 50}%`,
                      }}
                  />
              ))}
            </div>

            <div className="relative z-10 text-center">
              <h3 className="text-4xl md:text-5xl text-white mb-6">
                Powered by Innovation
              </h3>
              <p className="text-xl text-[--bmw-silver] mb-8 max-w-3xl mx-auto">
                Every BMW is a masterpiece of engineering, combining decades of motorsport
                expertise with tomorrow's technology
              </p>

              <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(28,105,212,0.6)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-[--bmw-blue] text-white rounded-sm text-lg relative overflow-hidden"
              >
                <span className="relative z-10">Explore Technology</span>
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: [-200, 200] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </section>
  );
}