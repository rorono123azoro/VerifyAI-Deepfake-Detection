"use client";

import { useEffect, useRef } from "react";

export function AnimatedBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resize();
        window.addEventListener("resize", resize);

        class Particle {
            x: number;
            y: number;
            size: number;
            speedX: number;
            speedY: number;
            opacity: number;
            hue: number;
            pulse: number;
            pulseSpeed: number;

            constructor() {
                this.x = Math.random() * canvas!.width;
                this.y = Math.random() * canvas!.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random() * 0.5 + 0.1;
                this.hue = Math.random() * 60 + 150; // cyan-green range
                this.pulse = 0;
                this.pulseSpeed = Math.random() * 0.02 + 0.005;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.pulse += this.pulseSpeed;

                if (this.x < 0) this.x = canvas!.width;
                if (this.x > canvas!.width) this.x = 0;
                if (this.y < 0) this.y = canvas!.height;
                if (this.y > canvas!.height) this.y = 0;
            }

            draw() {
                const currentOpacity =
                    this.opacity + Math.sin(this.pulse) * 0.15;
                const currentSize =
                    this.size + Math.sin(this.pulse) * 0.5;

                ctx!.beginPath();
                ctx!.arc(this.x, this.y, Math.max(currentSize, 0.3), 0, Math.PI * 2);
                ctx!.fillStyle = `hsla(${this.hue}, 80%, 65%, ${Math.max(currentOpacity, 0)})`;
                ctx!.fill();

                // Glow effect
                ctx!.beginPath();
                ctx!.arc(this.x, this.y, Math.max(currentSize * 3, 1), 0, Math.PI * 2);
                ctx!.fillStyle = `hsla(${this.hue}, 80%, 65%, ${Math.max(currentOpacity * 0.15, 0)})`;
                ctx!.fill();
            }
        }

        // Create particles
        const particleCount = Math.min(
            Math.floor((canvas.width * canvas.height) / 12000),
            120
        );
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        // Connection lines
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

            particles.forEach((particle) => {
                particle.update();
                particle.draw();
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
