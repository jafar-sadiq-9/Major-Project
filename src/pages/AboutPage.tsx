import { motion } from "framer-motion";
import { Brain, Shield, Cpu, Github } from "lucide-react";

const features = [
  { icon: <Brain className="w-6 h-6" />, title: "GAN Architecture", desc: "Pix2Pix / CycleGAN-based generator for high-fidelity face reconstruction from masked inputs." },
  { icon: <Shield className="w-6 h-6" />, title: "ArcFace Verification", desc: "Additive Angular Margin Loss for robust identity-preserving face embeddings (512-d vectors)." },
  { icon: <Cpu className="w-6 h-6" />, title: "Real-Time Processing", desc: "Optimized inference pipeline achieving sub-2-second reconstruction per image on GPU." },
];

export default function AboutPage() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
        <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
          <Brain className="w-8 h-8 text-primary-foreground" />
        </div>
        <h2 className="text-3xl font-bold gradient-text mb-2">Masked Face Reconstruction System</h2>
        <p className="text-muted-foreground">using GAN and ArcFace Identity Preservation</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">Project Overview</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          This research project addresses the challenge of reconstructing original facial features obscured by masks. 
          Using a Generative Adversarial Network (GAN) trained on paired masked/unmasked face datasets, the system generates 
          photorealistic face reconstructions. Identity preservation is ensured through ArcFace embedding comparison, achieving 
          cosine similarity scores above 0.90 on benchmark datasets.
        </p>
      </motion.div>

      <div className="grid gap-4">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="glass-card-hover p-5 flex items-start gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
              {f.icon}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">{f.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="glass-card p-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">Tech Stack</h3>
        <div className="flex flex-wrap gap-2">
          {["PyTorch", "ArcFace", "Pix2Pix GAN", "OpenCV", "MTCNN", "React", "TailwindCSS"].map((t) => (
            <span key={t} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 border border-primary/20 text-primary">
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
