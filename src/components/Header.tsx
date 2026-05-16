import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faBell,
  faMagnifyingGlass,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

interface HeaderProps {
  onMenuToggle: () => void;
  activeSection: string;
}

const sectionTitles: Record<string, string> = {
  overview: "Tableau de bord",
  inscriptions: "Inscriptions",
  paiements: "Paiements",
  absences: "Absences",
  communication: "Communication",
  planning: "Planning",
  utilisateurs: "Utilisateurs",
};

export default function Header({ onMenuToggle, activeSection }: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-30 border-b border-[#002D62]/5 bg-white/80 backdrop-blur-xl"
    >
      <div className="flex items-center gap-3 px-4 py-3 md:px-6 md:py-4">
        <motion.button
          type="button"
          onClick={onMenuToggle}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#002D62]/5 text-[#002D62] lg:hidden"
          aria-label="Ouvrir le menu"
        >
          <FontAwesomeIcon icon={faBars} />
        </motion.button>

        <div className="min-w-0 flex-1">
          <motion.h1
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="truncate text-lg font-bold text-[#002D62] md:text-2xl"
          >
            {sectionTitles[activeSection] || "Tableau de bord"}
          </motion.h1>
          <p className="hidden text-sm text-[#333333]/60 sm:block">
            Gestion centralisee de votre association scolaire
          </p>
        </div>

        <div className="hidden items-center gap-2 rounded-xl bg-[#F5F5F5] px-4 py-2 md:flex">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="text-sm text-[#333333]/40" />
          <input
            type="text"
            placeholder="Rechercher..."
            readOnly
            className="w-40 bg-transparent text-sm text-[#333333] outline-none lg:w-56"
          />
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#002D62]/5 text-[#002D62]"
          aria-label="Notifications"
        >
          <FontAwesomeIcon icon={faBell} />
          <motion.span
            className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF5252] text-[10px] font-bold text-white"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            3
          </motion.span>
        </motion.button>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="hidden cursor-default items-center gap-2 rounded-xl bg-[#002D62]/5 px-3 py-2 sm:flex"
        >
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop"
            alt="Profil administrateur"
            className="h-8 w-8 rounded-full object-cover"
          />
          <div className="hidden lg:block">
            <p className="text-xs font-semibold text-[#002D62]">Administration</p>
            <p className="text-[10px] text-[#333333]/60">Marie Lefevre</p>
          </div>
          <FontAwesomeIcon icon={faChevronDown} className="text-xs text-[#333333]/40" />
        </motion.div>
      </div>
    </motion.header>
  );
}
