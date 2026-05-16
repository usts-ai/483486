import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StatCard from "../components/StatCard";
import EnrollmentChart from "../components/EnrollmentChart";
import PaymentChart from "../components/PaymentChart";
import ActivityFeed from "../components/ActivityFeed";
import AbsenceWidget from "../components/AbsenceWidget";
import QuickActions from "../components/QuickActions";
import UsersPreview from "../components/UsersPreview";
import { stats } from "../data/mockData";

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: { opacity: 0, y: -16, transition: { duration: 0.3 } },
};

export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <motion.div className="min-h-screen bg-gradient-to-br from-[#87CEFA]/10 via-[#F5F5F5] to-[#E6E6FA]/30">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="lg:pl-64">
        <Header
          onMenuToggle={() => setSidebarOpen(true)}
          activeSection={activeSection}
        />

        <main className="px-4 py-6 md:px-6 md:py-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-[#002D62] via-[#004080] to-[#00AEEF] p-6 shadow-2xl md:p-8"
          >
            <motion.div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1427504490125-2199c775f9e4?w=1200&h=400&fit=crop)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="mb-2 text-sm font-medium text-[#87CEFA]"
                >
                  Bienvenue sur votre espace administration
                </motion.p>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-2xl font-bold text-white md:text-3xl"
                >
                  ERP Scolaire Associatif
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mt-2 max-w-xl text-sm text-white/80 md:text-base"
                >
                  Centralisez inscriptions, paiements, absences et communication
                  pedagogique en un seul tableau de bord intuitif.
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="flex shrink-0 items-center gap-4"
              >
                <motion.div className="rounded-xl bg-white/10 px-4 py-3 text-center backdrop-blur-sm">
                  <p className="text-2xl font-bold text-white">98,2 %</p>
                  <p className="text-xs text-white/70">Taux de satisfaction</p>
                </motion.div>
                <motion.div className="hidden rounded-xl bg-white/10 px-4 py-3 text-center backdrop-blur-sm sm:block">
                  <p className="text-2xl font-bold text-[#66BB6A]">24/7</p>
                  <p className="text-xs text-white/70">Acces mobile PWA</p>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat, index) => (
                  <StatCard key={stat.id} {...stat} index={index} />
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                  <EnrollmentChart />
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <PaymentChart />
                    <AbsenceWidget />
                  </div>
                </div>

                <div className="space-y-6">
                  <QuickActions />
                  <ActivityFeed />
                  <UsersPreview />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </motion.div>
  );
}
