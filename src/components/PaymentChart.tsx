import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { paymentData } from "../data/mockData";

export default function PaymentChart() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="rounded-2xl bg-white p-4 shadow-lg shadow-[#002D62]/5 ring-1 ring-[#002D62]/5 md:p-6"
    >
      <h3 className="text-lg font-bold text-[#002D62]">Statut des paiements</h3>
      <p className="mb-4 text-sm text-[#333333]/60">Repartition globale</p>
      <div className="relative h-48 sm:h-56">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <PieChart>
            <Pie
              data={paymentData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={75}
              paddingAngle={4}
              dataKey="value"
              animationBegin={400}
              animationDuration={1200}
            >
              {paymentData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "#002D62",
                border: "none",
                borderRadius: "12px",
                color: "#fff",
                fontSize: "13px",
              }}
              formatter={(value) => [`${value} %`, "Part"]}
            />
          </PieChart>
        </ResponsiveContainer>
        <motion.div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
        >
          <motion.div className="text-center">
            <p className="text-2xl font-bold text-[#002D62]">72 %</p>
            <p className="text-xs text-[#333333]/60">Paye</p>
          </motion.div>
        </motion.div>
      </div>
      <motion.div className="mt-4 flex flex-wrap justify-center gap-3">
        {paymentData.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.1 }}
            className="flex items-center gap-2"
          >
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs font-medium text-[#333333]">
              {item.name} ({item.value} %)
            </span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
