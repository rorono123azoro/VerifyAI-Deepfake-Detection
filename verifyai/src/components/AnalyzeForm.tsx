import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2, RotateCcw } from "lucide-react";
import { AnalysisResult, type AnalysisData } from "./AnalysisResult";

/* ===== Mock Analysis ===== */
function generateMockAnalysis(text: string): AnalysisData {
    const wordCount = text.split(/\s+/).length;
    const hasExclamation = (text.match(/!/g) || []).length;
    const hasAllCaps = (text.match(/[A-Z]{3,}/g) || []).length;
    const emotional = hasExclamation > 2 || hasAllCaps > 1;

    const baseScore = emotional ? 30 + Math.random() * 20 : 60 + Math.random() * 30;
    const confidenceScore = Math.round(Math.min(Math.max(baseScore, 15), 95));

    let verdict: AnalysisData["verdict"];
    if (confidenceScore >= 70) verdict = "likely_real";
    else if (confidenceScore >= 50) verdict = "uncertain";
    else if (confidenceScore >= 35) verdict = "misleading";
    else verdict = "likely_fake";

    return {
        verdict,
        confidenceScore,
        summary: `Analysis of the provided ${wordCount}-word text indicates ${verdict === "likely_real"
                ? "strong credibility markers"
                : verdict === "uncertain"
                    ? "mixed signals about credibility"
                    : "potential misinformation indicators"
            }. The content was evaluated across multiple dimensions including language patterns, emotional tone, and factual consistency.`,
        factors: [
            {
                label: "Language & Tone",
                score: Math.round(emotional ? 25 + Math.random() * 30 : 60 + Math.random() * 35),
                detail: emotional
                    ? "High usage of emotional and sensational language detected."
                    : "Professional and balanced language observed.",
            },
            {
                label: "Factual Consistency",
                score: Math.round(45 + Math.random() * 45),
                detail: "Claims require cross-referencing with verified sources for full validation.",
            },
            {
                label: "Source Credibility",
                score: Math.round(40 + Math.random() * 40),
                detail: "Unable to verify original source. Additional verification recommended.",
            },
            {
                label: "Bias Detection",
                score: Math.round(emotional ? 20 + Math.random() * 35 : 55 + Math.random() * 35),
                detail: emotional
                    ? "Notable bias patterns detected in the content."
                    : "Minor bias indicators, largely balanced presentation.",
            },
        ],
        redFlags: emotional
            ? [
                "Excessive use of exclamation marks and ALL CAPS",
                "Emotionally charged language designed to provoke reaction",
                "Claims made without citations or verifiable sources",
            ]
            : [
                "Original source not independently verified",
                "Limited corroboration from other outlets",
            ],
        recommendations: [
            "Cross-reference key claims with trusted news outlets (Reuters, AP, BBC)",
            "Check if the story is reported by multiple independent sources",
            "Look for the original primary source or study being referenced",
            "Consider the publication date and whether the context is still current",
        ],
    };
}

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

        // Simulate AI analysis with a delay
        await new Promise((resolve) => setTimeout(resolve, 2000 + Math.random() * 1500));
        const mockResult = generateMockAnalysis(text);
        setResult(mockResult);
        setLoading(false);
    }, [text]);

    const handleReset = useCallback(() => {
        setText("");
        setResult(null);
        setError(null);
    }, []);

    return (
        <section id="analyze" className="px-6 pb-20">
            <div className="mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
                >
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

                        <textarea
                            value={text}
                            onChange={(e) => {
                                setText(e.target.value);
                                setError(null);
                            }}
                            placeholder="Paste the news article or text you want to verify..."
                            className="w-full min-h-[180px] resize-none rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground text-sm leading-relaxed p-4 outline-none transition-all duration-300 focus:shadow-lg focus:shadow-primary/10 focus:border-primary/40"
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
                                    <button
                                        onClick={handleReset}
                                        className="inline-flex items-center px-4 py-2 text-sm rounded-lg border border-border text-muted-foreground hover:text-foreground hover:bg-secondary btn-3d transition-colors"
                                    >
                                        <RotateCcw className="mr-2 h-4 w-4" />
                                        New Analysis
                                    </button>
                                )}
                                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                                    <button
                                        onClick={handleAnalyze}
                                        disabled={loading || text.trim().length < 20}
                                        className="inline-flex items-center px-5 py-2.5 text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 btn-3d transition-colors disabled:opacity-50 disabled:pointer-events-none"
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
                                    </button>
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
