import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
    const navRef = useRef(null);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            ref={navRef}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 ease-in-out px-6 py-3 rounded-full flex items-center justify-between backdrop-blur-md border border-transparent
        ${isScrolled
                    ? 'w-[90%] md:w-[600px] bg-[#001A33]/90 border-[#00FFFF]/20 shadow-[0_0_20px_rgba(0,255,255,0.1)] text-[#F5F5F5]'
                    : 'w-[95%] md:w-[800px] bg-transparent text-[#F5F5F5]'
                }`}
        >
            <div className="font-sans font-bold text-xl tracking-tight flex items-center gap-1">
                Full<span className="text-[#00FFFF]">Design</span>
            </div>

            <div className="hidden md:flex items-center gap-8 font-sans text-sm font-medium">
                <a href="#features" className="hover:text-[#00FFFF] transition-colors">Artefactos</a>
                <a href="#manifesto" className="hover:text-[#00FFFF] transition-colors">Manifiesto</a>
                <a href="#pricing" className="hover:text-[#00FFFF] transition-colors">Planes</a>
            </div>

            <button className={`magnetic-btn hidden md:block px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300
        ${isScrolled ? 'bg-[#00FFFF] text-[#001A33] hover:shadow-[0_0_15px_rgba(0,255,255,0.4)]' : 'bg-[#F5F5F5] text-[#001A33] hover:bg-[#00FFFF]'}`}>
                Iniciar Prueba
            </button>

            <button className="md:hidden">
                <Menu className="w-6 h-6 text-[#F5F5F5]" />
            </button>
        </nav>
    );
}
