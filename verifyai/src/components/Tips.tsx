import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
    AlertTriangle,
    Eye,
    MessageSquareWarning,
    Link2,
    Globe,
    Users,
} from "lucide-react";

const tips = [
    {
        icon: Eye,
        title: "Check the Source",
        description:
            "Verify the publishing outlet. Look for an About page, editorial staff, and contact information.",
    },
    {
        icon: MessageSquareWarning,
        title: "Watch for Emotional Language",
        description:
            "Fake news often uses sensational, fear-inducing, or outrage-provoking headlines and content.",
    },
    {
        icon: Link2,
        title: "Verify with Multiple Sources",
        description:
            "Cross-reference claims with established news organizations. If only one source reports it, be skeptical.",
    },
    {
        icon: Globe,
        title: "Check the URL",
        description:
            "Fake news sites often mimic real outlets with slightly altered domain names (e.g., .co instead of .com).",
    },
    {
        icon: AlertTriangle,
        title: "Beware of Missing Context",
        description:
            "Misleading content often omits crucial context. Look for the full story before sharing.",
    },
    {
        icon: Users,
        title: "Consider the Author",
        description:
            "Search for the author online. Credible journalists have a track record of published work.",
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
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        ref.current.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px) scale(1.02)`;
    };

    const handleMouseLeave = () => {
        if (!ref.current) return;
        ref.current.style.transform =
            "perspective(600px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)";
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

export function Tips() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

    return (
        <section id="tips" className="px-6 py-20" ref={sectionRef}>
            <div className="mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <h2 className="text-2xl md:text-4xl font-bold text-foreground">
                        Spotting Fake News
                    </h2>
                    <p className="mt-3 text-muted-foreground max-w-lg mx-auto text-lg">
                        Develop your critical thinking skills with these expert tips
                    </p>
                </motion.div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {tips.map((tip, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.1, type: "spring", stiffness: 100 }}
                        >
                            <TiltCard>
                                <div className="rounded-xl border border-border bg-card/80 backdrop-blur-sm p-5 h-full transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 group cursor-default">
                                    <motion.div
                                        whileHover={{ scale: 1.12, rotate: -5 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                        className="flex items-center justify-center rounded-lg bg-secondary/80 p-2.5 w-fit mb-4 group-hover:bg-primary/10 group-hover:shadow-md group-hover:shadow-primary/10 transition-all duration-300"
                                    >
                                        <tip.icon className="h-5 w-5 text-primary" />
                                    </motion.div>
                                    <h3 className="text-sm font-semibold text-foreground mb-1.5">
                                        {tip.title}
                                    </h3>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        {tip.description}
                                    </p>
                                </div>
                            </TiltCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
