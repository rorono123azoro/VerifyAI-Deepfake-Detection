import { useEffect, useRef } from "react";

export function AnimatedBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resize();
        window.addEventListener("resize", resize);

        interface Particle {
            x: number;
            y: number;
            size: number;
            speedX: number;
            speedY: number;
            opacity: number;
            hue: number;
            pulse: number;
            pulseSpeed: number;
        }

        const particles: Particle[] = [];
        const particleCount = Math.min(
            Math.floor((canvas.width * canvas.height) / 12000),
            120
        );

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.5,
                speedX: (Math.random() - 0.5) * 0.3,
                speedY: (Math.random() - 0.5) * 0.3,
                opacity: Math.random() * 0.5 + 0.1,
                hue: Math.random() * 60 + 150,
                pulse: 0,
                pulseSpeed: Math.random() * 0.02 + 0.005,
            });
        }

        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 120) {
                        const opacity = (1 - distance / 120) * 0.08;
                        ctx!.beginPath();
                        ctx!.strokeStyle = `hsla(175, 70%, 55%, ${opacity})`;
                        ctx!.lineWidth = 0.5;
                        ctx!.moveTo(particles[i].x, particles[i].y);
                        ctx!.lineTo(particles[j].x, particles[j].y);
                        ctx!.stroke();
                    }
                }
            }
        }

        function animate() {
            ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

            particles.forEach((p) => {
                p.x += p.speedX;
                p.y += p.speedY;
                p.pulse += p.pulseSpeed;

                if (p.x < 0) p.x = canvas!.width;
                if (p.x > canvas!.width) p.x = 0;
                if (p.y < 0) p.y = canvas!.height;
                if (p.y > canvas!.height) p.y = 0;

                const currentOpacity = p.opacity + Math.sin(p.pulse) * 0.15;
                const currentSize = p.size + Math.sin(p.pulse) * 0.5;

                ctx!.beginPath();
                ctx!.arc(p.x, p.y, Math.max(currentSize, 0.3), 0, Math.PI * 2);
                ctx!.fillStyle = `hsla(${p.hue}, 80%, 65%, ${Math.max(currentOpacity, 0)})`;
                ctx!.fill();

                // Glow
                ctx!.beginPath();
                ctx!.arc(p.x, p.y, Math.max(currentSize * 3, 1), 0, Math.PI * 2);
                ctx!.fillStyle = `hsla(${p.hue}, 80%, 65%, ${Math.max(currentOpacity * 0.15, 0)})`;
                ctx!.fill();
            });

            drawConnections();
            animationFrameId = requestAnimationFrame(animate);
        }

        animate();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 pointer-events-none"
            style={{ opacity: 0.6 }}
        />
    );
}
