import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Sparkles, MessageCircle, Info } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FeatureOne = () => {
    const [lines, setLines] = useState([]);

    useEffect(() => {
        const terminalOutput = [
            "> Iniciando escaneo de mercado...",
            "> Analizando oportunidades en tu nicho...",
            "> Optimizando segmentación...",
            "> [ÉXITO]: Público objetivo localizado.",
            "> Adquisición lista para despliegue."
        ];

        let currentLine = 0;
        const interval = setInterval(() => {
            if (currentLine < terminalOutput.length) {
                setLines(prev => {
                    if (prev.length === currentLine) {
                        return [...prev, terminalOutput[currentLine]];
                    }
                    return prev;
                });
                currentLine++;
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    setLines([]);
                    currentLine = 0;
                }, 5000); // Restart after 5s
            }
        }, 1200);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-96 bg-[#000814] rounded-2xl p-6 flex flex-col border border-[#00FFFF]/30 shadow-[0_0_20px_rgba(0,255,255,0.05)] overflow-hidden">
            <div className="flex items-center gap-2 mb-4 border-b border-[#00FFFF]/20 pb-4">
                <Search className="w-5 h-5 text-[#00FFFF]" />
                <h3 className="font-sans font-semibold text-lg text-[#F5F5F5]">Auditoría de Mercado</h3>
            </div>

            <div className="flex-1 font-mono text-sm flex flex-col gap-2 relative z-10">
                {lines.map((line, i) => (
                    <div
                        key={i}
                        className={`${line.includes('ÉXITO') || line.includes('localizado') ? 'text-[#FF00FF] font-bold drop-shadow-[0_0_8px_rgba(255,0,255,0.5)]' : 'text-[#00FFFF] opacity-80'}`}
                    >
                        {line}
                    </div>
                ))}
                <div className="w-2 h-4 bg-[#00FFFF] animate-ping mt-1"></div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00FFFF]/5 blur-3xl rounded-full pointer-events-none"></div>
        </div>
    );
};

const FeatureTwo = () => {
    const [progress, setProgress] = useState(0);
    const [niche, setNiche] = useState('E-commerce');

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    setNiche(n => {
                        const niches = ['E-commerce', 'Inmobiliaria', 'Servicios B2B', 'Salud y Bienestar', 'SaaS', 'Educación'];
                        const currentIndex = niches.indexOf(n);
                        return niches[(currentIndex + 1) % niches.length];
                    });
                    return 0;
                }
                return prev + 5;
            });
        }, 150);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-96 bg-[#001A33] rounded-2xl p-6 flex flex-col border border-[#FF00FF]/30 shadow-[0_0_20px_rgba(255,0,255,0.05)] overflow-hidden">
            <div className="flex items-center gap-2 mb-4 border-b border-[#FF00FF]/20 pb-4">
                <Sparkles className="w-5 h-5 text-[#FF00FF]" />
                <h3 className="font-sans font-semibold text-lg text-[#F5F5F5]">Creative IA</h3>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center relative z-10">
                <div className="w-full flex justify-between text-xs text-[#F5F5F5]/60 mb-2 font-mono uppercase">
                    <span>Target: {niche}</span>
                    <span>{progress}%</span>
                </div>

                {/* Progress Bar Container */}
                <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden mb-6">
                    <div
                        className="h-full bg-gradient-to-r from-[#00FFFF] to-[#FF00FF] transition-all duration-150 ease-linear shadow-[0_0_10px_rgba(255,0,255,0.5)]"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>

                {/* Simulated Image Generation Area */}
                <div className="w-full flex-1 border border-white/10 rounded-lg bg-black/40 flex items-center justify-center overflow-hidden relative group">
                    <div className={`absolute inset-0 bg-gradient-to-br from-[#00FFFF]/10 to-[#FF00FF]/10 transition-opacity duration-500 ${progress === 100 ? 'opacity-100' : 'opacity-0'}`}></div>

                    {progress < 100 ? (
                        <div className="flex flex-col items-center gap-3">
                            <Sparkles className="w-8 h-8 text-[#FF00FF] animate-spin" style={{ animationDuration: '3s' }} />
                            <span className="font-mono text-xs text-[#00FFFF] animate-pulse">Generando variaciones para la industria...</span>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-2 text-center p-4">
                            <span className="font-sans font-bold text-[#F5F5F5] text-sm">Campaña Optimizada Lista</span>
                            <span className="font-sans text-xs text-[#00FFFF]">CTR Estimado: 5.2%</span>
                        </div>
                    )}
                </div>
            </div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#FF00FF]/10 blur-3xl rounded-full pointer-events-none"></div>
        </div>
    );
};

const FeatureThree = () => {
    const listRef = useRef(null);
    const [messages, setMessages] = useState([]);
    const possibleMessages = [
        "Nueva cotización recibida",
        "Nueva cotización recibida: Alta Prioridad",
        "Nueva cotización recibida: Solicitud de contacto",
        "Nueva cotización recibida"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            const randomMsg = possibleMessages[Math.floor(Math.random() * possibleMessages.length)];
            const newMsg = { id: Date.now(), text: randomMsg };

            setMessages(prev => {
                const next = [...prev, newMsg];
                if (next.length > 5) return next.slice(1);
                return next;
            });
        }, 2000);
        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (listRef.current && listRef.current.lastChild) {
            gsap.from(listRef.current.lastChild, {
                y: 20,
                opacity: 0,
                duration: 0.5,
                ease: "back.out(1.7)"
            });
        }
    }, [messages]);

    return (
        <div className="relative w-full h-96 bg-[#001A33] rounded-2xl p-6 flex flex-col border border-[#F5F5F5]/10 shadow-lg overflow-hidden">
            <div className="flex items-center gap-2 mb-4 border-b border-[#F5F5F5]/10 pb-4">
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                <h3 className="font-sans font-semibold text-lg text-[#F5F5F5]">Conversión</h3>
            </div>

            <div className="flex-1 overflow-hidden relative flex flex-col justify-end" ref={listRef}>
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className="mb-3 w-[85%] bg-[#004A33] border border-[#25D366]/30 self-start p-3 rounded-2xl rounded-tl-sm shadow-md"
                    >
                        <p className="font-sans text-sm text-[#F5F5F5]">{msg.text}</p>
                        <span className="text-[10px] text-[#25D366] mt-1 block font-mono">Justo ahora</span>
                    </div>
                ))}
            </div>
            {/* Gradient mask to fade out top messages */}
            <div className="absolute top-[70px] left-0 w-full h-12 bg-gradient-to-b from-[#001A33] to-transparent pointer-events-none"></div>
            <div className="absolute inset-0 border-[3px] border-[#00FFFF]/0 transition-colors duration-300 pointer-events-none rounded-2xl hover:border-[#25D366]/30"></div>
        </div>
    );
};

export default function Features() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".feature-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="features" className="py-32 px-6 md:px-20 max-w-7xl mx-auto bg-[#001A33]">
            <div className="mb-20 text-center max-w-4xl mx-auto">
                <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-[#F5F5F5] tracking-tight flex flex-col">
                    <span>Artefactos</span>
                    <span className="font-serif italic text-[#00FFFF] mt-2 drop-shadow-[0_0_20px_rgba(0,255,255,0.3)]">Funcionales</span>
                </h2>
                <p className="font-sans text-[#F5F5F5]/70 mt-6 text-lg md:text-xl leading-relaxed">
                    Sistemas de alto rendimiento diseñados exclusivamente para escalar facturación.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="feature-card"><FeatureOne /></div>
                <div className="feature-card"><FeatureTwo /></div>
                <div className="feature-card"><FeatureThree /></div>
            </div>
        </section>
    );
}
