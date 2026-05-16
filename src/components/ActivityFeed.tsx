import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserPlus,
  faEuroSign,
  faCalendarXmark,
  faEnvelope,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import { activities } from "../data/mockData";

const typeConfig: Record<
  string,
  { icon: typeof faUserPlus; color: string; bg: string }
> = {
  inscription: { icon: faUserPlus, color: "#00AEEF", bg: "#00AEEF15" },
  paiement: { icon: faEuroSign, color: "#66BB6A", bg: "#66BB6A15" },
  absence: { icon: faCalendarXmark, color: "#FFD700", bg: "#FFD70020" },
  message: { icon: faEnvelope, color: "#7B1FA2", bg: "#7B1FA215" },
  visio: { icon: faVideo, color: "#40E0D0", bg: "#40E0D015" },
};

export default function ActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="rounded-2xl bg-white p-4 shadow-lg shadow-[#002D62]/5 ring-1 ring-[#002D62]/5 md:p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold text-[#002D62]">Activite recente</h3>
        <motion.span
          className="flex h-2 w-2 rounded-full bg-[#66BB6A]"
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </div>
      <div className="space-y-3">
        {activities.map((activity, index) => {
          const config = typeConfig[activity.type] || typeConfig.inscription;
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.08 }}
              whileHover={{ x: 6, backgroundColor: "#f8fafc" }}
              className="flex cursor-default items-start gap-3 rounded-xl p-3 transition-colors"
            >
              <motion.div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: config.bg, color: config.color }}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <FontAwesomeIcon icon={config.icon} className="text-sm" />
              </motion.div>
              <motion.div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#002D62]">
                  {activity.title}
                </p>
                <p className="truncate text-xs text-[#333333]/70">{activity.desc}</p>
                <p className="mt-1 text-xs text-[#333333]/50">{activity.time}</p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
