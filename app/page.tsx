import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { AnalyzeForm } from "@/components/analyze-form";
import { HowItWorks } from "@/components/how-it-works";
import { Tips } from "@/components/tips";
import { Footer } from "@/components/footer";
import { AnimatedBackground } from "@/components/animated-background";

export default function Page() {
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
