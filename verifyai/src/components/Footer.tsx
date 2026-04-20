import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export function Footer() {
    return (
        <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="border-t border-border/30 px-6 py-10 relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-t from-primary/[0.02] to-transparent pointer-events-none" />

            <div className="relative mx-auto max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2"
                >
                    <div className="animate-glow-pulse rounded-md p-1">
                        <Shield className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground animated-underline cursor-default">
                        VerifyAI
                    </span>
                </motion.div>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-xs text-muted-foreground text-center"
                >
                    This tool provides AI-based analysis and should not be considered
                    definitive fact-checking. Always verify with trusted sources.
                </motion.p>
            </div>
        </motion.footer>
    );
}
