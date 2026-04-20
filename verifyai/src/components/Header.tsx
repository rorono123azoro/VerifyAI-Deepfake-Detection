import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Search, BarChart3, AlertTriangle, Menu, X } from "lucide-react";

const navLinks = [
    { href: "#analyze", icon: Search, label: "Analyze" },
    { href: "#how-it-works", icon: BarChart3, label: "How It Works" },
    { href: "#tips", icon: AlertTriangle, label: "Tips" },
];

export function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            className={`sticky top-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-card/90 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-border/30"
                    : "bg-card/50 backdrop-blur-sm border-b border-border/20"
                }`}
        >
            <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
                <motion.div
                    className="flex items-center gap-3"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                >
                    <div className="flex items-center justify-center rounded-lg bg-primary/10 p-2 animate-glow-pulse">
                        <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-lg font-semibold tracking-tight text-primary">
                        VerifyAI
                    </span>
                </motion.div>

                <nav className="hidden md:flex items-center gap-2">
                    {navLinks.map((link, i) => (
                        <motion.a
                            key={link.href}
                            href={link.href}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                            whileHover={{ y: -2 }}
                            className="animated-underline text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-secondary/50"
                        >
                            <link.icon className="h-4 w-4" />
                            {link.label}
                        </motion.a>
                    ))}
                </nav>

                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </motion.button>
            </div>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden overflow-hidden bg-card/95 backdrop-blur-xl border-t border-border/20"
                    >
                        <nav className="flex flex-col px-6 py-4 gap-2">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.href}
                                    href={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-secondary/50"
                                >
                                    <link.icon className="h-4 w-4" />
                                    {link.label}
                                </motion.a>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
