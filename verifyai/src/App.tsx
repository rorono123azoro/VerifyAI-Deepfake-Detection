import { AnimatedBackground } from "./components/AnimatedBackground";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AnalyzeForm } from "./components/AnalyzeForm";
import { HowItWorks } from "./components/HowItWorks";
import { Tips } from "./components/Tips";
import { Footer } from "./components/Footer";

export default function App() {
    return (
        <div className="min-h-screen bg-background relative">
            <AnimatedBackground />
            <div className="relative z-10">
                <Header />
                <main>
                    <Hero />
                    <AnalyzeForm />
                    <HowItWorks />
                    <Tips />
                </main>
                <Footer />
            </div>
        </div>
    );
}
