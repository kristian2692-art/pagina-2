import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
    const sectionRef = useRef(null);
    const text1Ref = useRef(null);
    const text2Ref = useRef(null);
    const lineRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                text1Ref.current,
                { opacity: 0, x: -50 },
                {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 60%",
                    },
                    opacity: 1,
                    x: 0,
                    duration: 1.2,
                    ease: "power3.out"
                }
            );

            gsap.fromTo(
                lineRef.current,
                { scaleX: 0 },
                {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 50%",
                    },
                    scaleX: 1,
                    duration: 1.5,
                    ease: "power3.inOut",
                    transformOrigin: "left center"
                }
            );

            gsap.fromTo(
                text2Ref.current,
                { opacity: 0, x: 50 },
                {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 40%",
                    },
                    opacity: 1,
                    x: 0,
                    duration: 1.2,
                    ease: "power3.out",
                    delay: 0.5
                }
            );

            // Subtle parallax
            gsap.to(".manifesto-bg", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
                y: 100,
                ease: "none"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="manifesto"
            className="relative w-full py-32 md:py-48 flex items-center overflow-hidden bg-[#001A33] px-6 md:px-20"
        >
            {/* Background Parallax & Noise */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#001A33] via-[#000814] to-[#001A33]"></div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#00FFFF]/5 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#FF00FF]/5 blur-[120px] rounded-full pointer-events-none"></div>
            </div>

            <div className="relative z-10 max-w-6xl mx-auto w-full">
                <div className="flex flex-col gap-12 md:gap-24 relative">
                    {/* Decorative Line connecting thoughts */}
                    <div
                        ref={lineRef}
                        className="absolute left-4 md:left-8 top-16 bottom-16 w-[2px] bg-gradient-to-b from-[#F5F5F5]/10 via-[#00FFFF] to-[#FF00FF] hidden md:block"
                    ></div>

                    <h2
                        ref={text1Ref}
                        className="font-sans font-medium text-3xl md:text-5xl lg:text-7xl tracking-tight text-[#F5F5F5]/40 max-w-4xl md:pl-20"
                    >
                        Lo tradicional es esperar a que el <span className="text-[#F5F5F5]/60 italic">cliente te encuentre.</span>
                    </h2>

                    <h2
                        ref={text2Ref}
                        className="font-sans font-bold text-4xl md:text-6xl lg:text-7xl tracking-tight text-[#F5F5F5] max-w-5xl self-end text-right"
                    >
                        En FullDesign hacemos que tú{" "}
                        <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#00FFFF] to-[#FF00FF] block mt-2 drop-shadow-[0_0_15px_rgba(255,0,255,0.3)]">
                            encuentres al cliente ideal
                        </span>
                        {" "}, donde sea que esté.
                    </h2>
                </div>
            </div>
        </section>
    );
}
