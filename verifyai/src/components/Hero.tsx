import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, Scan, Sparkles } from "lucide-react";

const featureBadges = [
    { icon: Shield, text: "Multi-Factor Analysis" },
    { icon: Scan, text: "Instant Results" },
    { icon: Sparkles, text: "AI-Powered" },
];

export function Hero() {
    const tiltRef = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!tiltRef.current) return;
        const rect = tiltRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        tiltRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    };

    const handleMouseLeave = () => {
        if (!tiltRef.current) return;
        tiltRef.current.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    };

    return (
        <section className="relative overflow-hidden py-24 md:py-36 px-6">
            {/* Ambient light effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"
                    style={{ animation: "float 6s ease-in-out infinite" }}
                />
                <div
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[100px]"
                    style={{ animation: "float-reverse 7s ease-in-out infinite" }}
                />
            </div>

            {/* Floating 3D icons */}
            {mounted && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <motion.div
                        className="absolute top-20 left-[10%] text-primary/20"
                        animate={{ y: [-10, 15, -10], rotate: [0, 10, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <Shield className="h-10 w-10" />
                    </motion.div>
                    <motion.div
                        className="absolute top-32 right-[15%] text-primary/15"
                        animate={{ y: [10, -15, 10], rotate: [0, -8, 0] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    >
                        <Scan className="h-8 w-8" />
                    </motion.div>
                    <motion.div
                        className="absolute bottom-24 left-[20%] text-primary/15"
                        animate={{ y: [-8, 12, -8], rotate: [0, 5, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    >
                        <Sparkles className="h-9 w-9" />
                    </motion.div>
                    <motion.div
                        className="absolute bottom-32 right-[12%] text-primary/10"
                        animate={{ y: [5, -18, 5], rotate: [0, -12, 0] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    >
                        <Shield className="h-12 w-12" />
                    </motion.div>
                </div>
            )}

            {/* Main content with 3D tilt */}
            <div
                ref={tiltRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative mx-auto max-w-4xl text-center"
                style={{ transition: "transform 0.15s ease-out", transformStyle: "preserve-3d" }}
            >
                <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                    className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 animate-glow-pulse"
                >
                    <Sparkles className="h-4 w-4 text-primary animate-icon-bounce" />
                    <span className="text-xs font-medium text-primary tracking-wide uppercase">
                        AI-Powered Analysis
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2, type: "spring", stiffness: 80 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-tight"
                >
                    Detect Fake News
                    <br />
                    <span className="gradient-text">Before It Spreads</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
                >
                    Paste any news article and get an instant AI-powered credibility
                    analysis with confidence scores, red flags, and actionable
                    recommendations.
                </motion.p>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-6 md:gap-8 text-sm text-muted-foreground">
                    {featureBadges.map((badge, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
                            whileHover={{ scale: 1.08, y: -3 }}
                            className="flex items-center gap-2 rounded-full border border-border/50 bg-card/50 px-4 py-2 backdrop-blur-sm cursor-default"
                        >
                            <badge.icon className="h-4 w-4 text-primary" />
                            <span>{badge.text}</span>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="mt-16"
                >
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="mx-auto w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1.5"
                    >
                        <motion.div
                            animate={{ height: ["30%", "60%", "30%"] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="w-1 bg-primary/50 rounded-full"
                        />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
