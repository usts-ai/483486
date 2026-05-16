import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faEuroSign,
  faCalendarDays,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

const iconMap: Record<string, typeof faUsers> = {
  users: faUsers,
  euro: faEuroSign,
  calendar: faCalendarDays,
  message: faEnvelope,
};

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: string;
  color: string;
  index: number;
}

export default function StatCard({
  label,
  value,
  change,
  positive,
  icon,
  color,
  index,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-lg shadow-[#002D62]/5 ring-1 ring-[#002D62]/5"
    >
      <motion.div
        className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-10"
        style={{ backgroundColor: color }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${color}20`, color }}
        whileHover={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 0.5 }}
      >
        <FontAwesomeIcon icon={iconMap[icon] || faUsers} className="text-lg" />
      </motion.div>
      <p className="text-sm font-medium text-[#333333]/70">{label}</p>
      <p className="mt-1 text-2xl font-bold text-[#002D62] md:text-3xl">{value}</p>
      <p
        className={`mt-2 text-sm font-semibold ${
          positive ? "text-[#66BB6A]" : "text-[#FF5252]"
        }`}
      >
        {change} vs mois dernier
      </p>
    </motion.div>
  );
}
