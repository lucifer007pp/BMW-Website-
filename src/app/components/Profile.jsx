import { motion } from "motion/react";
import {
  User,
  Settings,
  Car,
  Heart,
  Calendar,
  MapPin,
  Award,
  TrendingUp,
  Bell,
  Shield,
  CreditCard,
  FileText,
  Phone,
  Mail,
  Edit3,
  Check,
  Star,
  Zap
} from "lucide-react";
import { useState } from "react";

export function Profile() {
  const [activeTab, setActiveTab] = useState("overview");

  const userProfile = {
    name: "Michael Schmidt",
    email: "michael.schmidt@bmw.com",
    phone: "+1 (555) 123-4567",
    location: "Munich, Germany",
    memberSince: "2020",
    tier: "M Performance Elite",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
  };

  const userStats = [
    { icon: Car, label: "Vehicles Owned", value: "3", color: "#1C69D4" },
    { icon: Calendar, label: "Years with BMW", value: "6", color: "#00D4FF" },
    { icon: Award, label: "Loyalty Points", value: "12,450", color: "#FF6B35" },
    { icon: TrendingUp, label: "Service History", value: "98%", color: "#2D7DE8" },
  ];

  const garage = [
    {
      model: "BMW M3 Competition",
      year: "2024",
      vin: "WBS8M9C51PEK12345",
      color: "Portimao Blue Metallic",
      mileage: "8,450 mi",
      nextService: "12,000 mi",
      image: "https://images.unsplash.com/photo-1615908397724-6dc711db34a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      status: "Active",
    },
    {
      model: "BMW iX xDrive50",
      year: "2024",
      vin: "5UX23EU08P9L67890",
      color: "Mineral White Metallic",
      mileage: "5,230 mi",
      nextService: "10,000 mi",
      image: "https://images.unsplash.com/photo-1665950799706-610088e8d006?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      status: "Active",
    },
    {
      model: "BMW M5 CS",
      year: "2022",
      vin: "WBS33AY08NCJ23456",
      color: "Brands Hatch Grey Metallic",
      mileage: "22,890 mi",
      nextService: "25,000 mi",
      image: "https://images.unsplash.com/photo-1668028526646-361088b266e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      status: "Inactive",
    },
  ];

  const savedConfigurations = [
    {
      id: 1,
      model: "BMW M4 Competition",
      color: "Isle of Man Green",
      price: "$89,900",
      created: "2 days ago",
      thumbnail: "https://images.unsplash.com/photo-1615908397724-6dc711db34a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
    {
      id: 2,
      model: "BMW X7 M60i",
      color: "Carbon Black Metallic",
      price: "$112,300",
      created: "1 week ago",
      thumbnail: "https://images.unsplash.com/photo-1635990215146-9931957ac509?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
  ];

  const recentActivity = [
    { icon: Calendar, action: "Scheduled service appointment", date: "Today, 2:30 PM", color: "#1C69D4" },
    { icon: Heart, action: "Saved M4 Competition configuration", date: "2 days ago", color: "#FF6B35" },
    { icon: FileText, action: "Downloaded ownership documents", date: "1 week ago", color: "#00D4FF" },
    { icon: Award, action: "Earned 500 loyalty points", date: "2 weeks ago", color: "#2D7DE8" },
  ];

  return (
      <section className="relative min-h-screen py-32 bg-[--bmw-black] overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
              linear-gradient(rgba(28, 105, 212, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(28, 105, 212, 0.3) 1px, transparent 1px)
            `,
                backgroundSize: "80px 80px",
              }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Profile Header */}
          <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-lg p-8 mb-8"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Avatar */}
              <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  className="relative"
              >
                <div className="w-32 h-32 rounded-full border-4 border-[--bmw-blue] overflow-hidden glass-card">
                  <img
                      src={userProfile.avatar}
                      alt={userProfile.name}
                      className="w-full h-full object-cover"
                  />
                </div>
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute bottom-0 right-0 w-10 h-10 bg-[--bmw-blue] rounded-full flex items-center justify-center"
                >
                  <Edit3 className="w-5 h-5 text-white" />
                </motion.button>
              </motion.div>

              {/* User Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-4xl text-white mb-2">{userProfile.name}</h1>
                    <div className="flex items-center gap-3">
                      <div className="px-4 py-1 bg-gradient-to-r from-[--bmw-blue] to-[--bmw-accent] rounded-full flex items-center gap-2">
                        <Star className="w-4 h-4 text-white fill-white" />
                        <span className="text-sm text-white">{userProfile.tier}</span>
                      </div>
                      <span className="text-[--bmw-silver]">
                      Member since {userProfile.memberSince}
                    </span>
                    </div>
                  </div>

                  <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 glass-card rounded-sm text-white flex items-center gap-2"
                  >
                    <Settings className="w-4 h-4" />
                    <span>Edit Profile</span>
                  </motion.button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2 text-[--bmw-silver]">
                    <Mail className="w-4 h-4 text-[--bmw-blue]" />
                    <span className="text-sm">{userProfile.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[--bmw-silver]">
                    <Phone className="w-4 h-4 text-[--bmw-blue]" />
                    <span className="text-sm">{userProfile.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[--bmw-silver]">
                    <MapPin className="w-4 h-4 text-[--bmw-blue]" />
                    <span className="text-sm">{userProfile.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-8 border-t border-white/10">
              {userStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="text-center"
                    >
                      <div
                          className="w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${stat.color}20`, border: `2px solid ${stat.color}` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: stat.color }} />
                      </div>
                      <p className="text-3xl text-white mb-1">{stat.value}</p>
                      <p className="text-sm text-[--bmw-silver]">{stat.label}</p>
                    </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Tab Navigation */}
          <div className="glass-card rounded-lg p-2 mb-8 flex gap-2">
            {(["overview", "garage", "saved", "settings"]).map((tab) => (
                <motion.button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-1 px-6 py-3 rounded-sm capitalize transition-all ${
                        activeTab === tab
                            ? "bg-[--bmw-blue] text-white"
                            : "text-[--bmw-silver] hover:text-white"
                    }`}
                >
                  {tab}
                </motion.button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {activeTab === "overview" && (
                  <>
                    {/* My Garage */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card rounded-lg p-6"
                    >
                      <h2 className="text-2xl text-white mb-6 flex items-center gap-2">
                        <Car className="w-6 h-6 text-[--bmw-blue]" />
                        My Garage
                      </h2>

                      <div className="space-y-4">
                        {garage.slice(0, 2).map((vehicle, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.02, x: 5 }}
                                className="glass-card rounded-lg overflow-hidden cursor-pointer"
                            >
                              <div className="flex gap-4 p-4">
                                <img
                                    src={vehicle.image}
                                    alt={vehicle.model}
                                    className="w-32 h-24 object-cover rounded-lg"
                                />

                                <div className="flex-1">
                                  <div className="flex items-start justify-between mb-2">
                                    <div>
                                      <h3 className="text-white">{vehicle.model}</h3>
                                      <p className="text-sm text-[--bmw-silver]">{vehicle.year} • {vehicle.color}</p>
                                    </div>
                                    <div className="px-3 py-1 bg-green-500/20 border border-green-500 rounded-full text-xs text-green-500">
                                      {vehicle.status}
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-2 gap-2 text-xs text-[--bmw-silver]">
                                    <div>Mileage: <span className="text-white">{vehicle.mileage}</span></div>
                                    <div>Next Service: <span className="text-white">{vehicle.nextService}</span></div>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                        ))}
                      </div>

                      <motion.button
                          whileHover={{ scale: 1.02 }}
                          className="w-full mt-4 py-3 border border-white/20 rounded-sm text-[--bmw-silver] hover:text-white hover:border-white/40 transition-all"
                      >
                        View All Vehicles
                      </motion.button>
                    </motion.div>

                    {/* Recent Activity */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-card rounded-lg p-6"
                    >
                      <h2 className="text-2xl text-white mb-6 flex items-center gap-2">
                        <Zap className="w-6 h-6 text-[--bmw-blue]" />
                        Recent Activity
                      </h2>

                      <div className="space-y-4">
                        {recentActivity.map((activity, index) => {
                          const Icon = activity.icon;
                          return (
                              <motion.div
                                  key={index}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.1 }}
                                  className="flex items-start gap-4 pb-4 border-b border-white/10 last:border-0"
                              >
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                                    style={{ backgroundColor: `${activity.color}20` }}
                                >
                                  <Icon className="w-5 h-5" style={{ color: activity.color }} />
                                </div>
                                <div className="flex-1">
                                  <p className="text-white mb-1">{activity.action}</p>
                                  <p className="text-sm text-[--bmw-silver]">{activity.date}</p>
                                </div>
                              </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  </>
              )}

              {activeTab === "garage" && (
                  <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass-card rounded-lg p-6"
                  >
                    <h2 className="text-2xl text-white mb-6">All Vehicles</h2>

                    <div className="grid gap-6">
                      {garage.map((vehicle, index) => (
                          <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="glass-card rounded-lg overflow-hidden"
                          >
                            <img
                                src={vehicle.image}
                                alt={vehicle.model}
                                className="w-full h-64 object-cover"
                            />

                            <div className="p-6">
                              <div className="flex items-start justify-between mb-4">
                                <div>
                                  <h3 className="text-2xl text-white mb-1">{vehicle.model}</h3>
                                  <p className="text-[--bmw-silver]">{vehicle.year} • {vehicle.color}</p>
                                </div>
                                <div className={`px-4 py-1 rounded-full text-sm ${
                                    vehicle.status === "Active"
                                        ? "bg-green-500/20 border border-green-500 text-green-500"
                                        : "bg-gray-500/20 border border-gray-500 text-gray-500"
                                }`}>
                                  {vehicle.status}
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                                <div>
                                  <p className="text-[--bmw-silver]">VIN</p>
                                  <p className="text-white">{vehicle.vin}</p>
                                </div>
                                <div>
                                  <p className="text-[--bmw-silver]">Mileage</p>
                                  <p className="text-white">{vehicle.mileage}</p>
                                </div>
                                <div>
                                  <p className="text-[--bmw-silver]">Next Service</p>
                                  <p className="text-white">{vehicle.nextService}</p>
                                </div>
                              </div>

                              <div className="flex gap-3">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex-1 py-3 bg-[--bmw-blue] text-white rounded-sm"
                                >
                                  Schedule Service
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex-1 py-3 glass-card text-white rounded-sm"
                                >
                                  View Details
                                </motion.button>
                              </div>
                            </div>
                          </motion.div>
                      ))}
                    </div>
                  </motion.div>
              )}

              {activeTab === "saved" && (
                  <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass-card rounded-lg p-6"
                  >
                    <h2 className="text-2xl text-white mb-6 flex items-center gap-2">
                      <Heart className="w-6 h-6 text-[--bmw-blue]" />
                      Saved Configurations
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6">
                      {savedConfigurations.map((config) => (
                          <motion.div
                              key={config.id}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              whileHover={{ scale: 1.05, y: -5 }}
                              className="glass-card rounded-lg overflow-hidden cursor-pointer"
                          >
                            <img
                                src={config.thumbnail}
                                alt={config.model}
                                className="w-full h-48 object-cover"
                            />

                            <div className="p-4">
                              <h3 className="text-white mb-1">{config.model}</h3>
                              <p className="text-sm text-[--bmw-silver] mb-2">{config.color}</p>
                              <div className="flex items-center justify-between">
                                <span className="text-xl text-[--bmw-blue]">{config.price}</span>
                                <span className="text-xs text-[--bmw-silver]">{config.created}</span>
                              </div>
                            </div>
                          </motion.div>
                      ))}
                    </div>
                  </motion.div>
              )}

              {activeTab === "settings" && (
                  <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                  >
                    {/* Account Settings */}
                    <div className="glass-card rounded-lg p-6">
                      <h2 className="text-2xl text-white mb-6">Account Settings</h2>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm text-[--bmw-silver] mb-2">Email</label>
                          <input
                              type="email"
                              value={userProfile.email}
                              className="w-full px-4 py-3 glass-card rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-[--bmw-blue]"
                          />
                        </div>

                        <div>
                          <label className="block text-sm text-[--bmw-silver] mb-2">Phone</label>
                          <input
                              type="tel"
                              value={userProfile.phone}
                              className="w-full px-4 py-3 glass-card rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-[--bmw-blue]"
                          />
                        </div>

                        <div>
                          <label className="block text-sm text-[--bmw-silver] mb-2">Location</label>
                          <input
                              type="text"
                              value={userProfile.location}
                              className="w-full px-4 py-3 glass-card rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-[--bmw-blue]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Preferences */}
                    <div className="glass-card rounded-lg p-6">
                      <h2 className="text-2xl text-white mb-6">Preferences</h2>

                      <div className="space-y-4">
                        {[
                          { icon: Bell, label: "Email Notifications", checked: true },
                          { icon: Shield, label: "Two-Factor Authentication", checked: true },
                          { icon: Mail, label: "Marketing Communications", checked: false },
                        ].map((pref, index) => {
                          const Icon = pref.icon;
                          return (
                              <div key={index} className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
                                <div className="flex items-center gap-3">
                                  <Icon className="w-5 h-5 text-[--bmw-blue]" />
                                  <span className="text-white">{pref.label}</span>
                                </div>

                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    className={`w-12 h-6 rounded-full relative transition-colors ${
                                        pref.checked ? "bg-[--bmw-blue]" : "bg-gray-600"
                                    }`}
                                >
                                  <motion.div
                                      animate={{ x: pref.checked ? 24 : 2 }}
                                      className="absolute top-1 w-4 h-4 bg-white rounded-full"
                                  />
                                </motion.button>
                              </div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass-card rounded-lg p-6"
              >
                <h3 className="text-xl text-white mb-4">Quick Actions</h3>

                <div className="space-y-3">
                  {[
                    { icon: Calendar, label: "Schedule Service", color: "#1C69D4" },
                    { icon: CreditCard, label: "Payment Methods", color: "#00D4FF" },
                    { icon: FileText, label: "Documents", color: "#2D7DE8" },
                    { icon: Shield, label: "Insurance", color: "#FF6B35" },
                  ].map((action, index) => {
                    const Icon = action.icon;
                    return (
                        <motion.button
                            key={index}
                            whileHover={{ scale: 1.05, x: 5 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full p-3 glass-card rounded-sm text-left flex items-center gap-3 hover:border hover:border-[--bmw-blue] transition-all"
                        >
                          <div
                              className="w-10 h-10 rounded-full flex items-center justify-center"
                              style={{ backgroundColor: `${action.color}20` }}
                          >
                            <Icon className="w-5 h-5" style={{ color: action.color }} />
                          </div>
                          <span className="text-white">{action.label}</span>
                        </motion.button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Loyalty Rewards */}
              <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-card rounded-lg p-6"
              >
                <h3 className="text-xl text-white mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-[--bmw-blue]" />
                  Loyalty Rewards
                </h3>

                <div className="text-center mb-6">
                  <p className="text-5xl text-[--bmw-blue] mb-2">12,450</p>
                  <p className="text-[--bmw-silver]">Available Points</p>
                </div>

                <div className="space-y-2 mb-4">
                  <p className="text-sm text-[--bmw-silver]">Progress to next tier</p>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "75%" }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-[--bmw-blue] to-[--bmw-accent]"
                    />
                  </div>
                  <p className="text-xs text-[--bmw-silver]">2,550 points to M Performance Signature</p>
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-3 bg-[--bmw-blue] text-white rounded-sm"
                >
                  Redeem Points
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
  );
}