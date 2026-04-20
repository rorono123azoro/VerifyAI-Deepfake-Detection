import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, BarChart3, Shield, ArrowRight } from "lucide-react";

const steps = [
    {
        icon: Search,
        title: "Paste Your Content",
        description:
            "Copy and paste a news article, headline, or social media post into the analyzer.",
    },
    {
        icon: BarChart3,
        title: "AI Analysis",
        description:
            "Our AI evaluates credibility across multiple dimensions including language, bias, and emotional manipulation.",
    },
    {
        icon: Shield,
        title: "Get Your Verdict",
        description:
            "Receive a detailed breakdown with confidence scores, red flags, and recommendations for verification.",
    },
];

function TiltCard({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        ref.current.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(15px) scale(1.02)`;
    };

    const handleMouseLeave = () => {
        if (!ref.current) return;
        ref.current.style.transform =
            "perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)";
    };

    return (
        <div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transition: "transform 0.2s ease-out", transformStyle: "preserve-3d" }}
        >
            {children}
        </div>
    );
}

export function HowItWorks() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    return (
        <section id="how-it-works" className="px-6 py-20" ref={sectionRef}>
            <div className="mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <h2 className="text-2xl md:text-4xl font-bold text-foreground">
                        How It Works
                    </h2>
                    <p className="mt-3 text-muted-foreground max-w-lg mx-auto text-lg">
                        Three simple steps to verify any news content
                    </p>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-3">
                    {steps.map((step, i) => (
                        <div key={i} className="relative group" style={{ perspective: "1000px" }}>
                            <motion.div
                                initial={{ opacity: 0, y: 40, rotateX: 15 }}
                                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                                transition={{ duration: 0.6, delay: i * 0.2, type: "spring", stiffness: 80 }}
                            >
                                <TiltCard>
                                    <div className="rounded-xl border border-border bg-card/80 backdrop-blur-sm p-6 h-full transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 group-hover:bg-card">
                                        <div className="flex items-center gap-3 mb-4">
                                            <motion.div
                                                whileHover={{ scale: 1.15, rotate: 10 }}
                                                className="flex items-center justify-center rounded-lg bg-primary/10 p-2.5"
                                            >
                                                <step.icon className="h-5 w-5 text-primary" />
                                            </motion.div>
                                            <span className="text-xs font-semibold text-primary tracking-widest uppercase">
                                                {"Step " + (i + 1)}
                                            </span>
                                        </div>
                                        <h3 className="text-base font-semibold text-foreground mb-2">
                                            {step.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {step.description}
                                        </p>
                                        <div className="absolute top-4 right-4 text-6xl font-black text-primary/[0.03] select-none pointer-events-none">
                                            {i + 1}
                                        </div>
                                    </div>
                                </TiltCard>
                            </motion.div>

                            {i < steps.length - 1 && (
                                <motion.div
                                    className="hidden md:flex absolute top-1/2 -right-4 -translate-y-1/2 z-10"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: 0.6 + i * 0.2 }}
                                >
                                    <motion.div
                                        animate={{ x: [0, 5, 0] }}
                                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                    >
                                        <ArrowRight className="h-5 w-5 text-primary/40" />
                                    </motion.div>
                                </motion.div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
