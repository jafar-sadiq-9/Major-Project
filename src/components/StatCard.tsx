import { motion } from "framer-motion";
import { ReactNode } from "react";

const colorVariants = [
  { bg: "bg-primary/10", border: "border-primary/20", text: "text-primary" },
  { bg: "bg-neon-purple/10", border: "border-neon-purple/20", text: "text-neon-purple" },
  { bg: "bg-neon-amber/10", border: "border-neon-amber/20", text: "text-neon-amber" },
  { bg: "bg-neon-cyan/10", border: "border-neon-cyan/20", text: "text-neon-cyan" },
];

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: ReactNode;
  index?: number;
}

export function StatCard({ title, value, subtitle, icon, index = 0 }: StatCardProps) {
  const color = colorVariants[index % colorVariants.length];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="stat-card"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-lg ${color.bg} border ${color.border} flex items-center justify-center ${color.text}`}>
          {icon}
        </div>
        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{title}</span>
      </div>
      <p className="text-3xl font-bold gradient-text">{value}</p>
      {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
    </motion.div>
  );
}
