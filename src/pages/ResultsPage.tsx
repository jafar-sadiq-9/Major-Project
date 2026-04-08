import { useState } from "react";
import { motion } from "framer-motion";
import { Download, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CircularProgress } from "@/components/CircularProgress";

interface ResultsPageProps {
  image: string | null;       // Masked input image
  resultImage: string | null; // Reconstructed GAN output
}

export default function ResultsPage({ image, resultImage }: ResultsPageProps) {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2 className="text-2xl font-bold text-foreground mb-1">Reconstruction Results</h2>
        <p className="text-sm text-muted-foreground">Compare masked input with AI-reconstructed output</p>
      </motion.div>

      {/* Sample Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {["Masked Input", "Reconstructed Face", "Ground Truth"].map((label, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            className="glass-card p-4"
          >
            <div className="aspect-square bg-secondary/50 rounded-lg mb-3 flex items-center justify-center border border-border/50">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">🧑</span>
                </div>
                <p className="text-xs text-muted-foreground">Sample {label}</p>
              </div>
            </div>
            <p className="text-sm font-medium text-foreground text-center">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* Before / After Slider */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-6"
      >
        <h3 className="text-sm font-semibold text-foreground mb-4">Before / After Comparison</h3>

        <div className="relative h-64 rounded-lg overflow-hidden border border-border/50">
          {/* Masked Input */}
          {image && (
            <img
              src={image}
              alt="Masked Input"
              className="absolute top-0 left-0 w-full h-full object-cover"
            />
          )}

          {/* GAN Output */}
          {resultImage && (
            <img
              src={resultImage}
              alt="Reconstructed Face"
              className="absolute top-0 left-0 w-full h-full object-cover"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            />
          )}

          {/* Slider Input */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize z-10"
          />

          {/* Slider Handle */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-primary z-5"
            style={{ left: `${sliderPos}%` }}
          />
        </div>
      </motion.div>

      {/* Identity Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-8 flex flex-col md:flex-row items-center gap-8"
      >
        <CircularProgress value={92} label="Identity Similarity" />
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-sm font-medium text-foreground">Identity Match Confirmed</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Cosine Similarity Score</span>
              <span className="font-semibold gradient-text">0.923</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Confidence Level</span>
              <span className="font-semibold text-green-400">High</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">ArcFace Embedding Dim</span>
              <span className="font-semibold text-foreground">512</span>
            </div>
          </div>
          <Button variant="outline" className="mt-4 border-primary/30 text-primary hover:bg-primary/10">
            <Download className="w-4 h-4 mr-2" /> Download Result
          </Button>
        </div>
      </motion.div>
    </div>
  );
}