import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserPlus,
  faCreditCard,
  faCalendarXmark,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import { quickActions } from "../data/mockData";

const iconMap: Record<string, typeof faUserPlus> = {
  "user-plus": faUserPlus,
  "credit-card": faCreditCard,
  "calendar-x": faCalendarXmark,
  video: faVideo,
};

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.6 }}
      className="rounded-2xl bg-gradient-to-br from-[#002D62] to-[#004080] p-4 shadow-xl md:p-6"
    >
      <h3 className="mb-4 text-lg font-bold text-white">Actions rapides</h3>
      <motion.div className="grid grid-cols-2 gap-3">
        {quickActions.map((action, index) => (
          <motion.button
            key={action.id}
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + index * 0.08 }}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="flex flex-col items-center gap-2 rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <motion.div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{ backgroundColor: `${action.color}30`, color: action.color }}
              whileHover={{ rotate: [0, -8, 8, 0] }}
            >
              <FontAwesomeIcon
                icon={iconMap[action.icon] || faUserPlus}
                className="text-sm"
              />
            </motion.div>
            <span className="text-xs font-medium text-white leading-tight">
              {action.label}
            </span>
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}
