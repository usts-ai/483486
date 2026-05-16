import { motion } from "framer-motion";
import { recentUsers } from "../data/mockData";

const statusColors: Record<string, string> = {
  online: "#66BB6A",
  away: "#FFD700",
  offline: "#B0B0B0",
};

export default function UsersPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="rounded-2xl bg-white p-4 shadow-lg shadow-[#002D62]/5 ring-1 ring-[#002D62]/5 md:p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold text-[#002D62]">Utilisateurs connectes</h3>
        <motion.span
          className="rounded-full bg-[#00AEEF]/10 px-2 py-0.5 text-xs font-semibold text-[#00AEEF]"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          4 actifs
        </motion.span>
      </div>
      <div className="space-y-3">
        {recentUsers.map((user, index) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.65 + index * 0.08 }}
            whileHover={{ x: 4 }}
            className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#87CEFA]/10"
          >
            <div className="relative">
              <motion.img
                src={user.avatar}
                alt={user.name}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-white"
                whileHover={{ scale: 1.1 }}
              />
              <span
                className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white"
                style={{ backgroundColor: statusColors[user.status] }}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#002D62]">{user.name}</p>
              <p className="text-xs text-[#333333]/60">{user.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
