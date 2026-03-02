import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Pricing() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".pricing-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
                y: 60,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const tiers = [
        {
            name: "Lanzamiento",
            price: "$120.000",
            currency: "CLP",
            description: "Para negocios que necesitan activar campañas con urgencia.",
            features: ["Configuración inicial de Meta Ads", "1 Diseño estático al mes", "Soporte vía email"],
            isPopular: false
        },
        {
            name: "Plan Crecimiento",
            price: "$180.000",
            currency: "CLP",
            description: "Gestión total de anuncios, diseño con IA y optimización de ventas.",
            features: ["Gestión total de anuncios", "Diseño con IA", "Optimización de ventas", "Reportes semanales en vivo", "Soporte VIP por WhatsApp"],
            isPopular: true
        },
        {
            name: "Dominio",
            price: "A Medida",
            currency: "",
            description: "Adquisición a gran escala para líderes del nicho.",
            features: ["Presupuestos >$1M", "Estrategia Omnicanal", "Creación de Contenido In-house", "Consultoría Estratégica"],
            isPopular: false
        }
    ];

    return (
        <section ref={sectionRef} id="pricing" className="py-32 px-6 md:px-20 max-w-7xl mx-auto bg-[#001A33]">
            <div className="text-center mb-20">
                <h2 className="font-sans font-semibold text-4xl md:text-5xl lg:text-6xl text-[#F5F5F5] tracking-tight">
                    Optimización <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#00FFFF] to-[#FF00FF]">Rentable</span>
                </h2>
                <p className="font-sans text-[#F5F5F5]/70 mt-4 text-lg max-w-xl mx-auto">
                    El ROI empieza desde la primera creatividad que desplegamos. Ceros sorpresas, puro rendimiento.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
                {tiers.map((tier, idx) => (
                    <div
                        key={idx}
                        className={`pricing-card rounded-[2rem] p-8 flex flex-col h-full border ${tier.isPopular
                            ? 'bg-[#000814] text-[#F5F5F5] border-[#00FFFF]/50 md:-translate-y-4 shadow-[0_0_40px_rgba(0,255,255,0.2)] py-12 relative overflow-hidden'
                            : 'bg-[#001A33] text-[#F5F5F5] border-[#F5F5F5]/10'
                            }`}
                    >
                        {tier.isPopular && (
                            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#00FFFF] to-[#FF00FF]"></div>
                        )}

                        {tier.isPopular && (
                            <span className="font-mono text-xs tracking-widest uppercase text-[#FF00FF] mb-4 block animate-pulse">
                                * Recomendado
                            </span>
                        )}

                        <h3 className="font-sans font-bold text-2xl mb-2">{tier.name}</h3>
                        <p className={`text-sm mb-8 min-h-[40px] ${tier.isPopular ? 'text-[#F5F5F5]/80' : 'text-[#F5F5F5]/60'}`}>
                            {tier.description}
                        </p>

                        <div className={`font-serif text-5xl mb-8 flex items-end ${tier.isPopular ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#00FFFF] to-[#FF00FF]' : 'text-[#F5F5F5]'}`}>
                            {tier.price}
                            {tier.currency && <span className="font-sans text-sm pb-1 ml-2 opacity-60 text-[#F5F5F5]"> {tier.currency}/mes</span>}
                        </div>

                        <ul className="flex-1 space-y-4 mb-10">
                            {tier.features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <Check className={`w-5 h-5 shrink-0 ${tier.isPopular ? 'text-[#00FFFF]' : 'text-[#F5F5F5]/40'}`} />
                                    <span className={`text-sm ${tier.isPopular ? 'text-[#F5F5F5]' : 'text-[#F5F5F5]/80'}`}>{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <a
                            href={
                                tier.name === 'Lanzamiento' ? "https://wa.me/56939075314?text=Me%20interesa%20el%20Plan%20Lanzamiento" :
                                    tier.name === 'Plan Crecimiento' ? "https://wa.me/56939075314?text=Quiero%20contratar%20el%20Plan%20Crecimiento" :
                                        "https://wa.me/56939075314?text=Quiero%20información%20sobre%20el%20Plan%20Dominio"
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`magnetic-btn w-full py-4 rounded-full font-semibold text-sm transition-all duration-300 text-center block
                            ${tier.isPopular
                                    ? 'bg-[#00FFFF]/10 border border-[#00FFFF] text-[#00FFFF] hover:bg-[#00FFFF] hover:text-[#001A33] hover:shadow-[0_0_20px_rgba(0,255,255,0.6)]'
                                    : 'bg-[#F5F5F5]/10 text-[#F5F5F5] hover:bg-[#F5F5F5]/20'}`}>
                            {tier.isPopular ? '¡Activar mis 7 días GRATIS!' : (tier.price === "A Medida" ? "Agendar Auditoría" : "Solicitar Protocolo")}
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
}
