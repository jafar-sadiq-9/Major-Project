import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const lossData = Array.from({ length: 50 }, (_, i) => ({
  epoch: i + 1,
  generator: +(2.5 * Math.exp(-0.08 * i) + 0.3 + Math.random() * 0.05).toFixed(3),
  discriminator: +(1.8 * Math.exp(-0.06 * i) + 0.4 + Math.random() * 0.04).toFixed(3),
}));

const similarityDist = Array.from({ length: 10 }, (_, i) => ({
  range: `${(0.5 + i * 0.05).toFixed(2)}`,
  count: Math.round(i < 3 ? 5 + i * 3 : i < 7 ? 30 + (i - 3) * 15 : 80 - (i - 7) * 20),
}));

const tt = {
  contentStyle: {
    backgroundColor: "hsl(217 33% 17%)",
    border: "1px solid hsl(217 33% 30%)",
    borderRadius: "8px",
    color: "hsl(214 32% 91%)",
    fontSize: "12px",
  },
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2 className="text-2xl font-bold text-foreground mb-1">Model Analytics</h2>
        <p className="text-sm text-muted-foreground">Detailed training metrics and performance analysis</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Generator vs Discriminator Loss</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lossData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 25%)" />
            <XAxis dataKey="epoch" stroke="hsl(215 20% 55%)" fontSize={11} />
            <YAxis stroke="hsl(215 20% 55%)" fontSize={11} />
            <Tooltip {...tt} />
            <Line type="monotone" dataKey="generator" stroke="hsl(175 80% 55%)" strokeWidth={2} dot={false} name="Generator" />
            <Line type="monotone" dataKey="discriminator" stroke="hsl(270 75% 65%)" strokeWidth={2} dot={false} name="Discriminator" />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Identity Similarity Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={similarityDist}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 25%)" />
            <XAxis dataKey="range" stroke="hsl(215 20% 55%)" fontSize={11} />
            <YAxis stroke="hsl(215 20% 55%)" fontSize={11} />
            <Tooltip {...tt} />
            <Bar dataKey="count" fill="hsl(320 72% 60%)" radius={[4, 4, 0, 0]} opacity={0.8} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
