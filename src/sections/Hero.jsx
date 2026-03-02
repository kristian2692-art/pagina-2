import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
    const containerRef = useRef(null);
    const topTextRef = useRef(null);
    const bottomTextRef = useRef(null);
    const subRef = useRef(null);
    const ctaRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                [topTextRef.current, bottomTextRef.current, subRef.current, ctaRef.current],
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 1.5, stagger: 0.2, ease: 'power3.out', delay: 0.1 }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative w-full min-h-screen flex items-center justify-center overflow-hidden px-6 md:px-20 bg-[#001A33]"
        >
            {/* Background elements */}
            <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
                <div className="absolute w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] rounded-full bg-[#00FFFF]/10 blur-[120px] top-1/4 left-1/4 mix-blend-screen opacity-50 animate-pulse"></div>
                <div className="absolute w-[60vw] h-[60vw] md:w-[30vw] md:h-[30vw] rounded-full bg-[#FF00FF]/10 blur-[100px] bottom-1/4 right-1/4 mix-blend-screen opacity-40"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#001A33]/80 to-[#001A33]"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center mt-20">
                <h1 className="flex flex-col gap-4 mb-8">
                    <span
                        ref={topTextRef}
                        className="font-sans font-bold text-4xl md:text-7xl lg:text-8xl tracking-tight text-[#F5F5F5] opacity-0"
                    >
                        Tu Crecimiento es el
                    </span>
                    <span
                        ref={bottomTextRef}
                        className="font-serif italic text-6xl md:text-8xl lg:text-[11rem] leading-[0.8] text-[#FF00FF] opacity-0 drop-shadow-[0_0_30px_rgba(255,0,255,0.4)]"
                    >
                        Algoritmo
                    </span>
                </h1>

                <p
                    ref={subRef}
                    className="font-sans text-[#F5F5F5]/80 mt-8 max-w-2xl text-lg md:text-2xl leading-relaxed opacity-0"
                >
                    Transformamos tu inversión publicitaria en un flujo constante de clientes reales. Estrategias a medida para cualquier industria.
                </p>

                <div ref={ctaRef} className="mt-14 opacity-0 flex flex-col items-center">
                    <a
                        href="https://wa.me/56939075314?text=Hola%20Kristian,%20quiero%20activar%20mi%20prueba%20de%207%20días%20gratis."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center justify-center gap-3 px-8 py-5 md:px-12 md:py-6 bg-transparent overflow-hidden rounded-full border border-[#00FFFF]/30 hover:border-[#00FFFF] transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,255,255,0.3)]"
                    >
                        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#00FFFF]/0 via-[#00FFFF]/10 to-[#00FFFF]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        <span className="relative z-10 font-sans font-semibold text-lg md:text-xl text-[#00FFFF] group-hover:text-white transition-colors duration-300">
                            Iniciar mi prueba de 7 días GRATIS
                        </span>
                        <ArrowRight className="relative z-10 w-6 h-6 text-[#00FFFF] group-hover:text-white transition-colors duration-300 group-hover:translate-x-1" />
                    </a>
                    <div className="mt-6 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#00FFFF] animate-ping"></div>
                        <span className="text-[#00FFFF] font-mono text-sm tracking-widest uppercase">Cupos Limitados</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
