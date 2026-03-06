import { motion } from "framer-motion";
import { Circle } from "lucide-react";

const logs = [
  { time: "14:32:01", level: "INFO", msg: "System initialized successfully" },
  { time: "14:32:03", level: "INFO", msg: "GAN model loaded (checkpoint: epoch_200.pth)" },
  { time: "14:32:04", level: "INFO", msg: "ArcFace model loaded (ResNet-100 backbone)" },
  { time: "14:32:15", level: "INFO", msg: "Image uploaded: masked_face_001.jpg (512x512)" },
  { time: "14:32:16", level: "INFO", msg: "Face detected — bounding box: [102, 85, 410, 427]" },
  { time: "14:32:16", level: "PROC", msg: "GAN reconstruction started..." },
  { time: "14:32:17", level: "PROC", msg: "Forward pass through generator network" },
  { time: "14:32:18", level: "INFO", msg: "Reconstruction complete (1.24s)" },
  { time: "14:32:18", level: "PROC", msg: "ArcFace identity embedding extraction..." },
  { time: "14:32:19", level: "INFO", msg: "Identity matching completed — cosine similarity: 0.923" },
  { time: "14:32:19", level: "OK", msg: "Reconstruction successful — identity preserved ✓" },
  { time: "14:32:20", level: "INFO", msg: "Result saved: output/reconstructed_001.jpg" },
];

const levelColor: Record<string, string> = {
  INFO: "text-primary",
  PROC: "text-neon-cyan",
  OK: "text-green-400",
  WARN: "text-yellow-400",
  ERR: "text-destructive",
};

export default function LogsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2 className="text-2xl font-bold text-foreground mb-1">System Logs</h2>
        <p className="text-sm text-muted-foreground">Real-time processing logs and system events</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="terminal-bg p-4 space-y-1"
      >
        <div className="flex items-center gap-2 pb-3 mb-3 border-b border-border/50">
          <Circle className="w-3 h-3 fill-destructive text-destructive" />
          <Circle className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <Circle className="w-3 h-3 fill-green-400 text-green-400" />
          <span className="text-xs text-muted-foreground ml-2">mfrs-system-log</span>
        </div>
        {logs.map((log, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex gap-3 py-0.5 font-mono text-xs"
          >
            <span className="text-muted-foreground shrink-0">[{log.time}]</span>
            <span className={`shrink-0 w-12 font-semibold ${levelColor[log.level] || "text-foreground"}`}>{log.level}</span>
            <span className="text-foreground/80">{log.msg}</span>
          </motion.div>
        ))}
        <div className="pt-2 flex items-center gap-1">
          <span className="text-primary">❯</span>
          <span className="w-2 h-4 bg-primary/60 animate-pulse" />
        </div>
      </motion.div>
    </div>
  );
}
