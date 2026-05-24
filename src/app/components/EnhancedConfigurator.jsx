import { motion, AnimatePresence } from "motion/react";
import { Check, Palette, Sparkles, Settings2, DollarSign, Save, Share2, Download } from "lucide-react";
import { useState, useEffect } from "react";

const colors = [
  { name: "Alpine White", hex: "#FFFFFF", metallic: false, price: 0 },
  { name: "Black Sapphire", hex: "#0A0A0A", metallic: true, price: 550 },
  { name: "Portimao Blue", hex: "#1C69D4", metallic: true, price: 550 },
  { name: "Brooklyn Grey", hex: "#4A4A4A", metallic: true, price: 550 },
  { name: "Marina Bay Blue", hex: "#003D7A", metallic: true, price: 550 },
  { name: "Frozen Silver", hex: "#C0C0C0", metallic: false, price: 3200 },
  { name: "Fire Orange", hex: "#FF6B35", metallic: true, price: 550 },
  { name: "Tanzanite Blue", hex: "#2E5090", metallic: true, price: 550 },
  { name: "Skyscraper Grey", hex: "#6B7280", metallic: true, price: 550 },
];

const wheels = [
  { id: 1, name: "19\" M Light Alloy", style: "Style 826M", price: 0, image: "🔘" },
  { id: 2, name: "20\" M Performance", style: "Style 1000M", price: 2500, image: "⚙️" },
  { id: 3, name: "21\" Forged M", style: "Style 1001M", price: 4800, image: "⭕" },
];

const interiors = [
  { id: 1, name: "Black Vernasca Leather", color: "#1a1a1a", price: 0 },
  { id: 2, name: "Cognac Extended Leather", color: "#8B4513", price: 1500 },
  { id: 3, name: "Silverstone Extended Leather", color: "#6B7280", price: 1500 },
  { id: 4, name: "Kyalami Orange", color: "#FF6B35", price: 1500 },
];

const packages = [
  { id: 1, name: "Executive Package", features: ["Heated Seats", "Ambient Lighting", "Gesture Control"], price: 3500 },
  { id: 2, name: "M Sport Package", features: ["M Sport Suspension", "M Aerodynamics", "Sport Seats"], price: 5000 },
  { id: 3, name: "Technology Package", features: ["Head-Up Display", "Wireless Charging", "Premium Audio"], price: 4200 },
  { id: 4, name: "Driving Assistance Pro", features: ["Adaptive Cruise", "Lane Keep Assist", "Parking Assistant"], price: 2800 },
];

export function EnhancedConfigurator() {
  const basePrice = 74900;
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedWheel, setSelectedWheel] = useState(wheels[0]);
  const [selectedInterior, setSelectedInterior] = useState(interiors[0]);
  const [selectedPackages, setSelectedPackages] = useState([]);
  const [totalPrice, setTotalPrice] = useState(basePrice);
  const [showSummary, setShowSummary] = useState(false);

  // Calculate total price whenever selections change
  useEffect(() => {
    let price = basePrice;
    price += selectedColor.price;
    price += selectedWheel.price;
    price += selectedInterior.price;

    selectedPackages.forEach(packageId => {
      const pkg = packages.find(p => p.id === packageId);
      if (pkg) price += pkg.price;
    });

    setTotalPrice(price);
  }, [selectedColor, selectedWheel, selectedInterior, selectedPackages]);

  const togglePackage = (packageId) => {
    setSelectedPackages(prev =>
        prev.includes(packageId)
            ? prev.filter(id => id !== packageId)
            : [...prev, packageId]
    );
  };

  const handleSave = () => {
    const config = {
      color: selectedColor.name,
      wheels: selectedWheel.name,
      interior: selectedInterior.name,
      packages: selectedPackages.map(id => packages.find(p => p.id === id)?.name),
      totalPrice,
      timestamp: new Date().toISOString(),
    };

    localStorage.setItem('bmw-configuration', JSON.stringify(config));

    // Show confirmation
    alert('Configuration saved successfully!');
  };

  const handleShare = () => {
    const config = `My BMW M3 Configuration:\n` +
        `Color: ${selectedColor.name}\n` +
        `Wheels: ${selectedWheel.name}\n` +
        `Interior: ${selectedInterior.name}\n` +
        `Packages: ${selectedPackages.map(id => packages.find(p => p.id === id)?.name).join(', ')}\n` +
        `Total: $${totalPrice.toLocaleString()}`;

    if (navigator.share) {
      navigator.share({
        title: 'My BMW Configuration',
        text: config,
      }).catch(() => {
        // Fallback to clipboard
        navigator.clipboard.writeText(config);
        alert('Configuration copied to clipboard!');
      });
    } else {
      navigator.clipboard.writeText(config);
      alert('Configuration copied to clipboard!');
    }
  };

  return (
      <section id="configurator" className="relative py-32 bg-[--bmw-dark] overflow-hidden">
        {/* Animated Grid Background */}
        <motion.div
            animate={{ opacity: [0.02, 0.05, 0.02] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute inset-0"
            style={{
              backgroundImage: `
            linear-gradient(rgba(28, 105, 212, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(28, 105, 212, 0.1) 1px, transparent 1px)
          `,
              backgroundSize: "60px 60px",
            }}
        />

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
              <Settings2 className="w-4 h-4" />
              <span>BUILD & CONFIGURE</span>
            </motion.div>

            <h2 className="text-6xl md:text-7xl text-white mb-6">
              Build Your <span className="text-[--bmw-blue] text-glow">BMW M3</span>
            </h2>
            <p className="text-xl text-[--bmw-silver] max-w-2xl mx-auto">
              Customize every detail to create your perfect driving machine
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Car Preview */}
            <div className="sticky top-24">
              <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative"
              >
                <div className="glass-card rounded-lg p-8 relative overflow-hidden">
                  {/* Color & Specs Badges */}
                  <div className="absolute top-8 left-8 right-8 z-10 flex justify-between items-start">
                    <div className="glass-card px-4 py-2 rounded-full flex items-center gap-2">
                      <Palette className="w-4 h-4 text-[--bmw-accent]" />
                      <span className="text-sm text-white">{selectedColor.name}</span>
                      {selectedColor.metallic && (
                          <Sparkles className="w-3 h-3 text-yellow-400" />
                      )}
                    </div>

                    <div className="glass-card px-4 py-2 rounded-full">
                      <span className="text-sm text-white">{selectedWheel.name}</span>
                    </div>
                  </div>

                  {/* Car Image with Color Overlay */}
                  <div className="relative mt-16">
                    <AnimatePresence mode="wait">
                      <motion.div
                          key={selectedColor.hex + selectedWheel.id}
                          initial={{ opacity: 0, scale: 0.9, rotateY: -30 }}
                          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                          exit={{ opacity: 0, scale: 0.9, rotateY: 30 }}
                          transition={{ duration: 0.6 }}
                          className="relative"
                      >
                        <img
                            src="https://images.unsplash.com/photo-1615908397724-6dc711db34a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                            alt="BMW M3 Configurator"
                            className="w-full h-auto rounded-lg"
                        />

                        {/* Color Tint Overlay */}
                        <div
                            className="absolute inset-0 mix-blend-color rounded-lg opacity-70"
                            style={{ backgroundColor: selectedColor.hex }}
                        />

                        {/* Glow Effect */}
                        <motion.div
                            animate={{ opacity: [0.2, 0.5, 0.2] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute inset-0 blur-2xl rounded-lg"
                            style={{
                              background: `radial-gradient(circle at 50% 50%, ${selectedColor.hex}40, transparent 70%)`
                            }}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Price Display */}
                  <motion.div
                      className="mt-8 text-center"
                      key={totalPrice}
                      initial={{ scale: 1.1, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                  >
                    <p className="text-sm text-[--bmw-silver] mb-2">Your Configuration Price</p>
                    <div className="flex items-center justify-center gap-3">
                      <DollarSign className="w-8 h-8 text-[--bmw-blue]" />
                      <p className="text-6xl text-white font-light">
                        {totalPrice.toLocaleString()}
                      </p>
                    </div>

                    {totalPrice > basePrice && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-sm text-[--bmw-accent] mt-2"
                        >
                          +${(totalPrice - basePrice).toLocaleString()} from base
                        </motion.p>
                    )}
                  </motion.div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-6">
                    <motion.button
                        onClick={handleSave}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 py-3 glass-card text-white rounded-sm flex items-center justify-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>Save</span>
                    </motion.button>

                    <motion.button
                        onClick={handleShare}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 py-3 glass-card text-white rounded-sm flex items-center justify-center gap-2"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </motion.button>

                    <motion.button
                        onClick={() => setShowSummary(!showSummary)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-3 glass-card text-white rounded-sm"
                    >
                      <Download className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Configuration Options */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-8 max-h-[800px] overflow-y-auto pr-4 custom-scrollbar"
            >
              {/* Exterior Color */}
              <div className="glass-card rounded-lg p-6">
                <h3 className="text-2xl text-white mb-2 flex items-center gap-2">
                  <Palette className="w-6 h-6 text-[--bmw-blue]" />
                  Exterior Color
                </h3>
                <p className="text-sm text-[--bmw-silver] mb-6">
                  {selectedColor.price > 0 && `+$${selectedColor.price.toLocaleString()}`}
                </p>

                <div className="grid grid-cols-3 gap-4">
                  {colors.map((color) => (
                      <motion.button
                          key={color.name}
                          onClick={() => setSelectedColor(color)}
                          whileHover={{ scale: 1.1, y: -5 }}
                          whileTap={{ scale: 0.95 }}
                          className="relative group"
                      >
                        <div
                            className={`w-full aspect-square rounded-lg border-2 transition-all ${
                                selectedColor.name === color.name
                                    ? "border-[--bmw-blue] shadow-lg shadow-[--bmw-blue]/50 scale-105"
                                    : "border-white/20"
                            }`}
                            style={{
                              backgroundColor: color.hex,
                              boxShadow:
                                  selectedColor.name === color.name
                                      ? `0 0 20px ${color.hex}60, 0 0 40px ${color.hex}40`
                                      : "none",
                            }}
                        >
                          {selectedColor.name === color.name && (
                              <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="absolute inset-0 flex items-center justify-center"
                              >
                                <div className="w-10 h-10 bg-[--bmw-blue] rounded-full flex items-center justify-center shadow-lg">
                                  <Check className="w-6 h-6 text-white" />
                                </div>
                              </motion.div>
                          )}

                          {color.metallic && (
                              <Sparkles className="absolute top-2 right-2 w-5 h-5 text-yellow-400 drop-shadow-lg" />
                          )}
                        </div>

                        <div className="mt-2 text-center">
                          <p className="text-xs text-[--bmw-silver] group-hover:text-white transition-colors">
                            {color.name}
                          </p>
                          {color.price > 0 && (
                              <p className="text-xs text-[--bmw-accent]">
                                +${color.price}
                              </p>
                          )}
                        </div>
                      </motion.button>
                  ))}
                </div>
              </div>

              {/* Wheels */}
              <div className="glass-card rounded-lg p-6">
                <h3 className="text-2xl text-white mb-6">Wheels</h3>

                <div className="space-y-3">
                  {wheels.map((wheel) => (
                      <motion.button
                          key={wheel.id}
                          onClick={() => setSelectedWheel(wheel)}
                          whileHover={{ scale: 1.02, x: 5 }}
                          whileTap={{ scale: 0.98 }}
                          className={`w-full p-5 rounded-lg border-2 transition-all text-left relative overflow-hidden ${
                              selectedWheel.id === wheel.id
                                  ? "border-[--bmw-blue] bg-[--bmw-blue]/10"
                                  : "border-white/10 hover:border-white/30"
                          }`}
                      >
                        {selectedWheel.id === wheel.id && (
                            <motion.div
                                layoutId="wheel-selected"
                                className="absolute inset-0 bg-gradient-to-r from-[--bmw-blue]/10 to-transparent"
                            />
                        )}

                        <div className="relative flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <span className="text-4xl">{wheel.image}</span>
                            <div>
                              <p className="text-white font-medium">{wheel.name}</p>
                              <p className="text-sm text-[--bmw-silver]">{wheel.style}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <p className="text-[--bmw-accent]">
                              {wheel.price > 0 ? `+$${wheel.price.toLocaleString()}` : 'Included'}
                            </p>
                            {selectedWheel.id === wheel.id && (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-7 h-7 bg-[--bmw-blue] rounded-full flex items-center justify-center"
                                >
                                  <Check className="w-4 h-4 text-white" />
                                </motion.div>
                            )}
                          </div>
                        </div>
                      </motion.button>
                  ))}
                </div>
              </div>

              {/* Interior */}
              <div className="glass-card rounded-lg p-6">
                <h3 className="text-2xl text-white mb-6">Interior</h3>

                <div className="grid grid-cols-2 gap-4">
                  {interiors.map((interior) => (
                      <motion.button
                          key={interior.id}
                          onClick={() => setSelectedInterior(interior)}
                          whileHover={{ scale: 1.05, y: -5 }}
                          whileTap={{ scale: 0.95 }}
                          className="relative"
                      >
                        <div
                            className={`w-full aspect-square rounded-lg border-2 transition-all ${
                                selectedInterior.id === interior.id
                                    ? "border-[--bmw-blue] shadow-lg shadow-[--bmw-blue]/50"
                                    : "border-white/20"
                            }`}
                            style={{ backgroundColor: interior.color }}
                        >
                          {selectedInterior.id === interior.id && (
                              <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="absolute inset-0 flex items-center justify-center"
                              >
                                <div className="w-10 h-10 bg-[--bmw-blue] rounded-full flex items-center justify-center">
                                  <Check className="w-6 h-6 text-white" />
                                </div>
                              </motion.div>
                          )}
                        </div>

                        <div className="mt-2 text-center">
                          <p className="text-xs text-[--bmw-silver]">
                            {interior.name}
                          </p>
                          {interior.price > 0 && (
                              <p className="text-xs text-[--bmw-accent]">
                                +${interior.price.toLocaleString()}
                              </p>
                          )}
                        </div>
                      </motion.button>
                  ))}
                </div>
              </div>

              {/* Packages */}
              <div className="glass-card rounded-lg p-6">
                <h3 className="text-2xl text-white mb-6">Optional Packages</h3>

                <div className="space-y-3">
                  {packages.map((pkg) => {
                    const isSelected = selectedPackages.includes(pkg.id);

                    return (
                        <motion.button
                            key={pkg.id}
                            onClick={() => togglePackage(pkg.id)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`w-full p-5 rounded-lg border-2 transition-all text-left ${
                                isSelected
                                    ? "border-[--bmw-blue] bg-[--bmw-blue]/10"
                                    : "border-white/10 hover:border-white/30"
                            }`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="text-white font-medium">{pkg.name}</p>
                              <p className="text-[--bmw-accent] text-sm">
                                +${pkg.price.toLocaleString()}
                              </p>
                            </div>

                            <motion.div
                                initial={{ scale: 0.8, backgroundColor: "rgba(0,0,0,0)" }}
                                animate={{
                                  scale: isSelected ? 1 : 0.8,
                                  backgroundColor: isSelected ? "var(--bmw-blue)" : "rgba(0,0,0,0)",
                                }}
                                className="w-7 h-7 rounded-full border-2 border-[--bmw-blue] flex items-center justify-center"
                            >
                              {isSelected && (
                                  <Check className="w-4 h-4 text-white" />
                              )}
                            </motion.div>
                          </div>

                          <ul className="space-y-1">
                            {pkg.features.map((feature, idx) => (
                                <li key={idx} className="text-sm text-[--bmw-silver] flex items-center gap-2">
                                  <div className="w-1 h-1 bg-[--bmw-blue] rounded-full" />
                                  {feature}
                                </li>
                            ))}
                          </ul>
                        </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Final CTA */}
              <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(28,105,212,0.6)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-5 bg-[--bmw-blue] text-white rounded-sm text-xl relative overflow-hidden"
              >
                <span className="relative z-10">Complete Configuration</span>
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: [-200, 200] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>
  );
}