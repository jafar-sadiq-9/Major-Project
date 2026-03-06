import { motion } from "framer-motion";
import { StatCard } from "@/components/StatCard";
import { Zap, Shield, Clock, Activity } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const lossData = Array.from({ length: 20 }, (_, i) => ({
  epoch: i + 1,
  generator: +(2.5 * Math.exp(-0.15 * i) + 0.3 + Math.random() * 0.1).toFixed(3),
  discriminator: +(1.8 * Math.exp(-0.12 * i) + 0.4 + Math.random() * 0.08).toFixed(3),
}));

const accuracyData = Array.from({ length: 20 }, (_, i) => ({
  epoch: i + 1,
  accuracy: +(60 + 35 * (1 - Math.exp(-0.2 * i)) + Math.random() * 2).toFixed(1),
}));

const chartTooltipStyle = {
  contentStyle: {
    backgroundColor: "hsl(217 33% 17%)",
    border: "1px solid hsl(217 33% 30%)",
    borderRadius: "8px",
    color: "hsl(214 32% 91%)",
    fontSize: "12px",
  },
};

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2 className="text-2xl font-bold text-foreground mb-1">Dashboard</h2>
        <p className="text-sm text-muted-foreground">Real-time AI model performance overview</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Gen Loss" value="0.342" subtitle="↓ 12% from last epoch" icon={<Zap className="w-5 h-5" />} index={0} />
        <StatCard title="Disc Loss" value="0.458" subtitle="Converging steadily" icon={<Activity className="w-5 h-5" />} index={1} />
        <StatCard title="ArcFace Score" value="0.923" subtitle="Identity similarity" icon={<Shield className="w-5 h-5" />} index={2} />
        <StatCard title="Proc. Time" value="1.2s" subtitle="Per image average" icon={<Clock className="w-5 h-5" />} index={3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">GAN Training Loss</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lossData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 25%)" />
              <XAxis dataKey="epoch" stroke="hsl(215 20% 55%)" fontSize={11} />
              <YAxis stroke="hsl(215 20% 55%)" fontSize={11} />
              <Tooltip {...chartTooltipStyle} />
              <Line type="monotone" dataKey="generator" stroke="hsl(175 80% 55%)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="discriminator" stroke="hsl(270 75% 65%)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">Reconstruction Accuracy</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={accuracyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 25%)" />
              <XAxis dataKey="epoch" stroke="hsl(215 20% 55%)" fontSize={11} />
              <YAxis stroke="hsl(215 20% 55%)" fontSize={11} />
              <Tooltip {...chartTooltipStyle} />
              <defs>
                <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(160 84% 50%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(160 84% 50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="accuracy" stroke="hsl(160 84% 50%)" fill="url(#accGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
}
