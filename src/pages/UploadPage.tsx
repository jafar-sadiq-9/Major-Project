import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, ArrowRight, Brain, Shield, Scan } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function UploadPage() {
  const [image, setImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback((file: File) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => setImage(e.target?.result as string);
      reader.readAsDataURL(file);
      setResultImage(null);
      setError(null);
    } else {
      setError("Please upload a valid image file.");
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
    },
    [handleFile]
  );

const handleReconstruct = async () => {
  if (!image) return;
  setProcessing(true);
  setError(null);

  try {
    const blob = await fetch(image).then((res) => res.blob());
    const formData = new FormData();
    formData.append("image", blob, "upload.png");

    const response = await fetch(
      "https://residential-departmental-claire-distribution.trycloudflare.com/predict",
      { method: "POST", body: formData }
    );

    if (!response.ok) throw new Error("Server error");
    const data = await response.json();
    setResultImage(`data:image/png;base64,${data.result}`);
  } catch (err: any) {
    console.error(err);
    setError(err.message || "Failed to reconstruct face. Try again.");
  } finally {
    setProcessing(false);
  }
};

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-10">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2 className="text-2xl font-bold text-foreground mb-1">Upload Image</h2>
        <p className="text-sm text-muted-foreground">
          Upload a masked face image for AI reconstruction
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`glass-card p-12 text-center cursor-pointer transition-all duration-300 ${
          dragOver ? "border-primary glow-border" : ""
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => document.getElementById("file-input")?.click()}
      >
        <input
          id="file-input"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />

        <AnimatePresence mode="wait">
          {image ? (
            <motion.div
              key="preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <img
                src={image}
                alt="Preview"
                className="max-h-64 mx-auto rounded-lg border border-border"
              />
              <p className="text-sm text-muted-foreground mt-4">
                Click to change image
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                <Upload className="w-7 h-7 text-primary" />
              </div>
              <p className="text-foreground font-medium mb-1">
                Drag & drop masked face image
              </p>
              <p className="text-sm text-muted-foreground">
                or click to browse · PNG, JPG up to 10MB
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {error && (
        <p className="text-red-500 text-center text-sm font-medium">{error}</p>
      )}

      {image && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center"
        >
          <Button
            className="btn-glow bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold"
            onClick={handleReconstruct}
            disabled={processing}
          >
            {processing ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              "Reconstruct Face"
            )}
          </Button>
        </motion.div>
      )}

      {resultImage && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 text-center"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">
            Reconstructed Face
          </h3>
          <img
            src={resultImage}
            alt="Reconstructed Face"
            className="mx-auto rounded-lg max-h-64 border border-border shadow-md"
          />
        </motion.div>
      )}

      {/* Pipeline visualization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-8"
      >
        <h3 className="text-sm font-semibold text-foreground mb-6 text-center">
          Processing Pipeline
        </h3>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {[
            { icon: <Scan className="w-5 h-5" />, label: "Masked Input", active: !!image },
            { icon: <Brain className="w-5 h-5" />, label: "GAN Reconstruction", active: processing },
            { icon: <Shield className="w-5 h-5" />, label: "ArcFace Matching", active: !!resultImage },
            { icon: <Upload className="w-5 h-5 rotate-180" />, label: "Output Face", active: !!resultImage },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-3">
              <div
                className={`flex flex-col items-center gap-2 px-4 py-3 rounded-xl border transition-all duration-500 ${
                  step.active
                    ? "border-primary/50 bg-primary/10 glow-border"
                    : "border-border/50 bg-secondary/30"
                }`}
              >
                <div className={step.active ? "text-primary" : "text-muted-foreground"}>
                  {step.icon}
                </div>
                <span className="text-xs font-medium text-muted-foreground">{step.label}</span>
              </div>
              {i < 3 && <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0" />}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}