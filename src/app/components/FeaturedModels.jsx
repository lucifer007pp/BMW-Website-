import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Zap, Gauge, Battery, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";

function ModelCard({ model, index }) {
  const cardRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [10, -10]), {
    stiffness: 100,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-10, 10]), {
    stiffness: 100,
    damping: 30,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
      <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15, duration: 0.8 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={() => setIsExpanded(!isExpanded)}
          style={{
            rotateX: isExpanded ? 0 : rotateX,
            rotateY: isExpanded ? 0 : rotateY,
            transformStyle: "preserve-3d",
          }}
          className="group relative glass-card rounded-lg overflow-hidden cursor-pointer perspective-1000"
      >
        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-20 px-3 py-1 glass-card rounded-full text-xs tracking-wider text-[--bmw-accent]">
          {model.category}
        </div>

        {/* Image Container */}
        <div className="relative h-80 overflow-hidden">
          <motion.img
              src={model.image}
              alt={model.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[--bmw-black] via-[--bmw-black]/60 to-transparent" />

          {/* Hover Glow */}
          <motion.div
              className="absolute inset-0 bg-gradient-to-t from-[--bmw-blue]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ transform: "translateZ(20px)" }}
          />
        </div>

        {/* Content */}
        <div className="relative p-6 space-y-4" style={{ transform: "translateZ(40px)" }}>
          <div>
            <h3 className="text-3xl text-white mb-1">{model.name}</h3>
            <p className="text-[--bmw-silver] text-sm">{model.tagline}</p>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-3 gap-4">
            {model.specs.map((spec, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + i * 0.1 }}
                    className="text-center"
                >
                  <spec.icon className="w-5 h-5 mx-auto mb-2 text-[--bmw-blue]" />
                  <p className="text-lg text-white">{spec.value}</p>
                  <p className="text-xs text-[--bmw-silver]">{spec.label}</p>
                </motion.div>
            ))}
          </div>

          {/* Price & CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <div>
              <p className="text-xs text-[--bmw-silver]">Starting at</p>
              <p className="text-2xl text-white">{model.price}</p>
            </div>

            <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "var(--bmw-blue)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 glass-card rounded-sm text-white group"
            >
              <span>Explore</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </div>

        {/* Expanded State Overlay */}
        {isExpanded && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 glass-card flex items-center justify-center z-30"
            >
              <div className="text-center space-y-4 p-8">
                <h3 className="text-4xl text-white">{model.name}</h3>
                <p className="text-[--bmw-silver]">Click to view full details</p>
                <div className="flex gap-3 justify-center">
                  <button className="px-6 py-3 bg-[--bmw-blue] text-white rounded-sm">
                    Configure
                  </button>
                  <button className="px-6 py-3 glass-card text-white rounded-sm">
                    Test Drive
                  </button>
                </div>
              </div>
            </motion.div>
        )}

        {/* 3D Border Effect */}
        <div
            className="absolute inset-0 pointer-events-none border border-[--bmw-blue]/0 group-hover:border-[--bmw-blue]/50 rounded-lg transition-colors"
            style={{ transform: "translateZ(50px)" }}
        />
      </motion.div>
  );
}

export function FeaturedModels() {
  const models = [
    {
      name: "BMW M3",
      tagline: "Competition Ready",
      image: "https://images.unsplash.com/photo-1615908397724-6dc711db34a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      category: "M SERIES",
      specs: [
        { icon: Gauge, label: "Power", value: "503 HP" },
        { icon: Zap, label: "0-60 mph", value: "3.4s" },
        { icon: Gauge, label: "Top Speed", value: "180 mph" },
      ],
      price: "$74,900",
    },
    {
      name: "BMW X5",
      tagline: "Luxury Performance SAV",
      image: "https://images.unsplash.com/photo-1635990215146-9931957ac509?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      category: "X SERIES",
      specs: [
        { icon: Gauge, label: "Power", value: "523 HP" },
        { icon: Zap, label: "0-60 mph", value: "4.1s" },
        { icon: Gauge, label: "Seats", value: "7" },
      ],
      price: "$82,300",
    },
    {
      name: "BMW i4",
      tagline: "Electric Gran Coupe",
      image: "https://images.unsplash.com/photo-1666005334804-9f80fb0bc594?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      category: "i SERIES",
      specs: [
        { icon: Battery, label: "Range", value: "301 mi" },
        { icon: Zap, label: "0-60 mph", value: "3.7s" },
        { icon: Battery, label: "Power", value: "536 HP" },
      ],
      price: "$67,300",
    },
    {
      name: "BMW 8 Series",
      tagline: "Gran Coupe Elegance",
      image: "https://images.unsplash.com/photo-1668028526646-361088b266e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      category: "LUXURY",
      specs: [
        { icon: Gauge, label: "Power", value: "523 HP" },
        { icon: Zap, label: "0-60 mph", value: "3.6s" },
        { icon: Gauge, label: "Style", value: "Premium" },
      ],
      price: "$91,800",
    },
  ];

  return (
      <section id="models" className="relative py-32 bg-gradient-to-b from-[--bmw-black] to-[--bmw-dark] overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
              linear-gradient(rgba(28, 105, 212, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(28, 105, 212, 0.3) 1px, transparent 1px)
            `,
                backgroundSize: "100px 100px",
              }}
          />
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
                className="inline-block px-4 py-2 glass-card rounded-full text-[--bmw-accent] text-sm tracking-wider mb-4"
            >
              OUR LINEUP
            </motion.div>

            <h2 className="text-6xl md:text-7xl text-white mb-6">
              Featured <span className="text-[--bmw-blue]">Models</span>
            </h2>
            <p className="text-xl text-[--bmw-silver] max-w-2xl mx-auto">
              Discover the perfect BMW that matches your driving passion
            </p>
          </motion.div>

          {/* Models Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-2000">
            {models.map((model, index) => (
                <ModelCard key={model.name} model={model} index={index} />
            ))}
          </div>

          {/* View All Models CTA */}
          <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-center mt-16"
          >
            <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(28,105,212,0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-[--bmw-blue] text-white rounded-sm text-lg relative overflow-hidden"
            >
              <span className="relative z-10">View All Models</span>
              <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: [-200, 200] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
            </motion.button>
          </motion.div>
        </div>
      </section>
  );
}