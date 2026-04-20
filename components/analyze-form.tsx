"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Search, Loader2, RotateCcw } from "lucide-react";
import { AnalysisResult, type AnalysisData } from "@/components/analysis-result";

export function AnalyzeForm() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -3;
    const rotateY = ((x - centerX) / centerX) * 3;

    cardRef.current.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(5px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      "perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
  };

  const handleAnalyze = useCallback(async () => {
    if (text.trim().length < 20) {
      setError("Please enter at least 20 characters to analyze.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.trim() }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Analysis failed. Please try again.");
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [text]);

  const handleReset = useCallback(() => {
    setText("");
    setResult(null);
    setError(null);
  }, []);

  return (
    <section id="analyze" className="px-6 pb-20">
      <div className="mx-auto max-w-4xl">
        {/* Wrapper for entrance animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
        >
          {/* Inner card with 3D tilt — separate from motion.div to avoid transform conflict */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="rounded-xl border border-border bg-card/80 backdrop-blur-sm p-6 md:p-8 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 relative overflow-hidden"
            style={{
              transition: "transform 0.2s ease-out, border-color 0.3s, box-shadow 0.3s",
              transformStyle: "preserve-3d",
            }}
          >
            {/* Scanner line during loading */}
            {loading && (
              <div
                className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent z-10"
                style={{ animation: "scanner 2s linear infinite" }}
              />
            )}

            <div className="flex items-center gap-3 mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex items-center justify-center rounded-lg bg-primary/10 p-2"
              >
                <Search className="h-5 w-5 text-primary" />
              </motion.div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Analyze News Content
                </h2>
                <p className="text-sm text-muted-foreground">
                  Paste a news article, headline, or social media post below
                </p>
              </div>
            </div>

            <Textarea
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setError(null);
              }}
              placeholder="Paste the news article or text you want to verify..."
              className="min-h-[180px] resize-none bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground text-sm leading-relaxed transition-all duration-300 focus:shadow-lg focus:shadow-primary/10 focus:border-primary/40"
              disabled={loading}
            />

            <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="text-xs text-muted-foreground">
                {text.length.toLocaleString()} characters
                {text.length > 0 && text.length < 20 && (
                  <span className="text-destructive ml-2">
                    (minimum 20 required)
                  </span>
                )}
              </span>
              <div className="flex items-center gap-3">
                {result && (
                  <Button
                    variant="outline"
                    onClick={handleReset}
                    className="border-border text-muted-foreground hover:text-foreground hover:bg-secondary btn-3d"
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    New Analysis
                  </Button>
                )}
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    onClick={handleAnalyze}
                    disabled={loading || text.trim().length < 20}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 btn-3d relative overflow-hidden"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Search className="mr-2 h-4 w-4" />
                        Analyze
                      </>
                    )}
                  </Button>
                </motion.div>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3"
              >
                <p className="text-sm text-destructive">{error}</p>
              </motion.div>
            )}
          </div>
        </motion.div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
              className="mt-8"
            >
              <AnalysisResult data={result} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
