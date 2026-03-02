import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Settings, ScanLine, Activity } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Archive() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.archive-card');

            cards.forEach((card, index) => {
                // Skip the last card since there is no card after it to trigger its fold
                if (index === cards.length - 1) return;

                gsap.to(card, {
                    scrollTrigger: {
                        trigger: cards[index + 1],
                        start: "top bottom",
                        end: "top top",
                        scrub: true,
                    },
                    scale: 0.9,
                    filter: "blur(20px)",
                    opacity: 0.5,
                    ease: "none"
                });
            });

            // Infinite rotate for gear
            gsap.to(".gear-spin", {
                rotation: 360,
                duration: 8,
                repeat: -1,
                ease: "linear"
            });

            // Laser scan
            gsap.to(".laser-scan", {
                y: 200,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "power1.inOut"
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="bg-[#1A1A1A]">
            {/* Card 1: Engranaje */}
            <div className="archive-card sticky top-0 w-full h-[100dvh] flex items-center justify-center bg-[#F2F0E9] text-[#1A1A1A] overflow-hidden border-b border-[#1A1A1A]/10">
                <div className="absolute inset-0 flex items-center justify-center opacity-5">
                    <Settings className="gear-spin w-[80vw] h-[80vw] text-[#2E4036]" />
                    <Settings className="gear-spin absolute w-[40vw] h-[40vw] text-[#CC5833]" style={{ animationDirection: 'reverse' }} />
                </div>
                <div className="relative z-10 text-center max-w-2xl px-6">
                    <span className="font-mono text-[#CC5833] text-sm uppercase tracking-widest block mb-4">[01 / ARCHIVO]</span>
                    <h2 className="font-serif italic text-6xl md:text-8xl mb-6 text-[#2E4036]">Sistemas</h2>
                    <p className="font-sans text-xl opacity-80">Arquitecturas precisas para procesos repetitivos. Reduciendo el caos a una ciencia medible.</p>
                </div>
            </div>

            {/* Card 2: Láser Escáner */}
            <div className="archive-card sticky top-0 w-full h-[100dvh] flex items-center justify-center bg-[#2E4036] text-[#F2F0E9] overflow-hidden border-b border-black/20">
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                    <div className="relative w-64 h-64 border-2 border-dashed border-[#F2F0E9]/30 rounded-full">
                        <ScanLine className="laser-scan absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 text-[#CC5833] opacity-50" />
                    </div>
                </div>
                <div className="relative z-10 text-center max-w-2xl px-6">
                    <span className="font-mono text-[#CC5833] text-sm uppercase tracking-widest block mb-4">[02 / ARCHIVO]</span>
                    <h2 className="font-sans font-bold text-6xl md:text-8xl mb-6">Auditoría</h2>
                    <p className="font-sans text-xl opacity-80">Levantamiento topográfico de tu embudo. Encontrando las grietas donde se escapa la conversión.</p>
                </div>
            </div>

            {/* Card 3: Electrocardiograma */}
            <div className="archive-card sticky top-0 w-full h-[100dvh] flex items-center justify-center bg-[#1A1A1A] text-[#F2F0E9] overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                    <Activity className="w-full h-full text-[#CC5833] animate-pulse" strokeWidth={0.5} />
                </div>
                <div className="relative z-10 text-center max-w-2xl px-6">
                    <span className="font-mono text-[#CC5833] text-sm uppercase tracking-widest block mb-4">[03 / ARCHIVO]</span>
                    <h2 className="font-serif italic text-6xl md:text-8xl mb-6 text-white">Vitalidad</h2>
                    <p className="font-sans text-xl opacity-80">Inyectando salud a tu retención. Porque el tráfico sin recurrencia es solo un visitante.</p>
                </div>
            </div>
        </section>
    );
}
