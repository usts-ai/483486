import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGrip,
  faUsers,
  faEuroSign,
  faCalendarDays,
  faEnvelope,
  faClock,
  faShieldHalved,
  faGraduationCap,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { navItems } from "../data/mockData";

const iconMap: Record<string, typeof faGrip> = {
  grid: faGrip,
  users: faUsers,
  euro: faEuroSign,
  calendar: faCalendarDays,
  message: faEnvelope,
  clock: faClock,
  shield: faShieldHalved,
};

interface SidebarProps {
  activeSection: string;
  onSectionChange: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

function SidebarContent({
  activeSection,
  onSectionChange,
  onClose,
}: Omit<SidebarProps, "isOpen">) {
  return (
    <aside className="flex h-full w-64 flex-col bg-[#002D62] text-white">
      <motion.div className="flex items-center gap-3 border-b border-white/10 p-5">
        <motion.div
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00AEEF] to-[#66BB6A]"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <FontAwesomeIcon icon={faGraduationCap} className="text-lg text-white" />
        </motion.div>
        <motion.div>
          <p className="text-sm font-bold leading-tight">EduERP</p>
          <p className="text-xs text-white/60">Association scolaire</p>
        </motion.div>
        <button
          type="button"
          onClick={onClose}
          className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 lg:hidden"
          aria-label="Fermer le menu"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </motion.div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {navItems.map((item, index) => {
          const isActive = activeSection === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => {
                onSectionChange(item.id);
                onClose();
              }}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              className={`relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                isActive
                  ? "bg-white/15 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#00AEEF]/30 to-[#66BB6A]/20"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <FontAwesomeIcon
                icon={iconMap[item.icon] || faGrip}
                className="relative z-10 text-sm"
              />
              <span className="relative z-10">{item.label}</span>
            </motion.button>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <motion.div className="overflow-hidden rounded-xl" whileHover={{ scale: 1.02 }}>
          <img
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=120&fit=crop"
            alt="Campus scolaire"
            className="h-20 w-full object-cover"
          />
          <motion.div className="bg-white/10 p-3 backdrop-blur-sm">
            <p className="text-xs font-semibold">Annee scolaire 2025-2026</p>
            <p className="text-xs text-white/60">Semestre 2 en cours</p>
          </motion.div>
        </motion.div>
      </div>
    </aside>
  );
}

export default function Sidebar({
  activeSection,
  onSectionChange,
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      <motion.div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:block">
        <SidebarContent
          activeSection={activeSection}
          onSectionChange={onSectionChange}
          onClose={onClose}
        />
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 z-50 lg:hidden"
            >
              <SidebarContent
                activeSection={activeSection}
                onSectionChange={onSectionChange}
                onClose={onClose}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
