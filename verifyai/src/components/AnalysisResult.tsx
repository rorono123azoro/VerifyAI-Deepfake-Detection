import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
    ShieldCheck,
    ShieldAlert,
    ShieldQuestion,
    Laugh,
    AlertTriangle,
    Flag,
    Lightbulb,
} from "lucide-react";

export type AnalysisData = {
    verdict: "likely_real" | "likely_fake" | "uncertain" | "satire" | "misleading";
    confidenceScore: number;
    summary: string;
    factors: { label: string; score: number; detail: string }[];
    redFlags: string[];
    recommendations: string[];
};

const verdictConfig = {
    likely_real: {
        label: "Likely Real",
        icon: ShieldCheck,
        color: "text-success",
        bg: "bg-success/10",
        border: "border-success/30",
        barColor: "bg-success",
        glowColor: "rgba(0, 200, 100, 0.3)",
    },
    likely_fake: {
        label: "Likely Fake",
        icon: ShieldAlert,
        color: "text-destructive",
        bg: "bg-destructive/10",
        border: "border-destructive/30",
        barColor: "bg-destructive",
        glowColor: "rgba(255, 80, 60, 0.3)",
    },
    uncertain: {
        label: "Uncertain",
        icon: ShieldQuestion,
        color: "text-warning",
        bg: "bg-warning/10",
        border: "border-warning/30",
        barColor: "bg-warning",
        glowColor: "rgba(255, 180, 50, 0.3)",
    },
    satire: {
        label: "Satire / Parody",
        icon: Laugh,
        color: "text-blue-400",
        bg: "bg-blue-400/10",
        border: "border-blue-400/30",
        barColor: "bg-blue-400",
        glowColor: "rgba(100, 140, 255, 0.3)",
    },
    misleading: {
        label: "Misleading",
        icon: AlertTriangle,
        color: "text-warning",
        bg: "bg-warning/10",
        border: "border-warning/30",
        barColor: "bg-warning",
        glowColor: "rgba(255, 180, 50, 0.3)",
    },
};

function getScoreBarColor(score: number) {
    if (score >= 70) return "bg-success";
    if (score >= 40) return "bg-warning";
    return "bg-destructive";
}

function getScoreTextColor(score: number) {
    if (score >= 70) return "text-success";
    if (score >= 40) return "text-warning";
    return "text-destructive";
}

function useAnimatedNumber(target: number, duration = 1500) {
    const [value, setValue] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;
        const startTime = Date.now();

        const tick = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(easedProgress * target));

            if (progress < 1) {
                requestAnimationFrame(tick);
            }
        };

        requestAnimationFrame(tick);
    }, [isInView, target, duration]);

    return { value, ref };
}

/* Simple progress bar */
function ProgressBar({ value, barColor }: { value: number; barColor: string }) {
    return (
        <div className="w-full bg-secondary rounded-full overflow-hidden">
            <div
                className={`h-full rounded-full transition-all duration-700 ease-out ${barColor}`}
                style={{ width: `${value}%`, minHeight: "6px" }}
            />
        </div>
    );
}

export function AnalysisResult({ data }: { data: AnalysisData }) {
    const config = verdictConfig[data.verdict];
    const Icon = config.icon;
    const confidenceCounter = useAnimatedNumber(data.confidenceScore);

    return (
        <div className="space-y-6">
            {/* Verdict Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9, rotateX: 15 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                transition={{ duration: 0.7, type: "spring", stiffness: 80 }}
                className={`rounded-xl border ${config.border} ${config.bg} p-6 md:p-8 backdrop-blur-sm`}
                style={{
                    boxShadow: `0 0 30px ${config.glowColor}, 0 0 60px ${config.glowColor.replace("0.3", "0.1")}`,
                }}
            >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <motion.div
                        initial={{ rotateY: 180, opacity: 0 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
                        className={`flex items-center justify-center rounded-xl ${config.bg} p-3`}
                        style={{ transformStyle: "preserve-3d" }}
                    >
                        <Icon className={`h-8 w-8 ${config.color}`} />
                    </motion.div>
                    <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                            <motion.h3
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className={`text-2xl font-bold ${config.color}`}
                            >
                                {config.label}
                            </motion.h3>
                            <motion.span
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                                ref={confidenceCounter.ref}
                                className={`rounded-full border ${config.border} ${config.bg} px-3 py-1 text-sm font-semibold ${config.color}`}
                            >
                                {confidenceCounter.value}% confidence
                            </motion.span>
                        </div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="mt-2 text-sm text-muted-foreground leading-relaxed"
                        >
                            {data.summary}
                        </motion.p>
                    </div>
                </div>

                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                    className="mt-6 origin-left"
                >
                    <ProgressBar value={data.confidenceScore} barColor={config.barColor} />
                </motion.div>
            </motion.div>

            {/* Factor Breakdown */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="rounded-xl border border-border bg-card/80 backdrop-blur-sm p-6 md:p-8"
            >
                <h3 className="text-lg font-semibold text-foreground mb-6">
                    Analysis Breakdown
                </h3>
                <div className="space-y-5">
                    {data.factors.map((factor, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + i * 0.15 }}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-foreground">
                                    {factor.label}
                                </span>
                                <span className={`text-sm font-semibold ${getScoreTextColor(factor.score)}`}>
                                    {factor.score}/100
                                </span>
                            </div>
                            <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ delay: 0.6 + i * 0.15, duration: 0.6, ease: "easeOut" }}
                                className="origin-left"
                            >
                                <ProgressBar value={factor.score} barColor={getScoreBarColor(factor.score)} />
                            </motion.div>
                            <p className="mt-1.5 text-xs text-muted-foreground">
                                {factor.detail}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Red Flags and Recommendations */}
            <div className="grid gap-6 md:grid-cols-2">
                {data.redFlags.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="rounded-xl border border-destructive/20 bg-destructive/5 backdrop-blur-sm p-6"
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <motion.div
                                animate={{ rotate: [0, -10, 10, 0] }}
                                transition={{ duration: 0.5, delay: 1 }}
                            >
                                <Flag className="h-5 w-5 text-destructive" />
                            </motion.div>
                            <h3 className="text-base font-semibold text-destructive">
                                Red Flags
                            </h3>
                        </div>
                        <ul className="space-y-3">
                            {data.redFlags.map((flag, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1 + i * 0.1 }}
                                    className="flex items-start gap-2.5 text-sm text-foreground/80"
                                >
                                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-destructive shrink-0" />
                                    {flag}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                )}

                {data.recommendations.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9, duration: 0.5 }}
                        className="rounded-xl border border-primary/20 bg-primary/5 backdrop-blur-sm p-6"
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <motion.div
                                animate={{ rotate: [0, 15, -15, 0] }}
                                transition={{ duration: 0.6, delay: 1.1 }}
                            >
                                <Lightbulb className="h-5 w-5 text-primary" />
                            </motion.div>
                            <h3 className="text-base font-semibold text-primary">
                                Recommendations
                            </h3>
                        </div>
                        <ul className="space-y-3">
                            {data.recommendations.map((rec, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1.1 + i * 0.1 }}
                                    className="flex items-start gap-2.5 text-sm text-foreground/80"
                                >
                                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                                    {rec}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
