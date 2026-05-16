import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { absencesByClass } from "../data/mockData";

const barColors = ["#00AEEF", "#66BB6A", "#FFD700", "#7B1FA2", "#40E0D0", "#FF5252"];

export default function AbsenceWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.6 }}
      className="rounded-2xl bg-white p-4 shadow-lg shadow-[#002D62]/5 ring-1 ring-[#002D62]/5 md:p-6"
    >
      <h3 className="text-lg font-bold text-[#002D62]">Absences par classe</h3>
      <p className="mb-4 text-sm text-[#333333]/60">Cette semaine</p>
      <div className="h-44 sm:h-48">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <BarChart data={absencesByClass} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <XAxis dataKey="classe" tick={{ fill: "#333333", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#333333", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: "#002D62",
                border: "none",
                borderRadius: "12px",
                color: "#fff",
                fontSize: "13px",
              }}
              cursor={{ fill: "#002D62", fillOpacity: 0.05 }}
            />
            <Bar dataKey="count" radius={[8, 8, 0, 0]} animationDuration={1200}>
              {absencesByClass.map((_, index) => (
                <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
