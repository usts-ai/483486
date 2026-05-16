import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { enrollmentData } from "../data/mockData";

export default function EnrollmentChart() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="rounded-2xl bg-white p-4 shadow-lg shadow-[#002D62]/5 ring-1 ring-[#002D62]/5 md:p-6"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
      >
        <motion.div>
          <h3 className="text-lg font-bold text-[#002D62]">
            Evolution des inscriptions
          </h3>
          <p className="text-sm text-[#333333]/60">
            Suivi annuel scolaire 2025-2026
          </p>
        </motion.div>
        <motion.span
          className="inline-flex w-fit items-center rounded-full bg-[#66BB6A]/15 px-3 py-1 text-xs font-semibold text-[#66BB6A]"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          +24 % objectif atteint
        </motion.span>
      </motion.div>
      <motion.div
        className="h-56 sm:h-64 md:h-72"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <AreaChart data={enrollmentData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorInscriptions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00AEEF" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#00AEEF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorObjectif" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#66BB6A" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#66BB6A" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#002D62" strokeOpacity={0.08} />
            <XAxis dataKey="mois" tick={{ fill: "#333333", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#333333", fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: "#002D62",
                border: "none",
                borderRadius: "12px",
                color: "#fff",
                fontSize: "13px",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }} />
            <Area
              type="monotone"
              dataKey="inscriptions"
              stroke="#00AEEF"
              strokeWidth={3}
              fill="url(#colorInscriptions)"
              name="Inscriptions"
              animationDuration={1500}
            />
            <Area
              type="monotone"
              dataKey="objectif"
              stroke="#66BB6A"
              strokeWidth={2}
              strokeDasharray="5 5"
              fill="url(#colorObjectif)"
              name="Objectif"
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
}
