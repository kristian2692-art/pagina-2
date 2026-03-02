export default function Footer() {
    return (
        <footer className="bg-[#000814] text-[#F5F5F5] rounded-t-[3rem] px-6 py-20 md:px-20 mt-0 relative overflow-hidden border-t border-[#00FFFF]/10">

            {/* Background Graphic */}
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#00FFFF]/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute -top-40 right-20 w-96 h-96 bg-[#FF00FF]/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12 relative z-10">

                {/* Left Col */}
                <div className="max-w-md">
                    <h2 className="font-sans font-bold text-3xl mb-6">Full<span className="text-[#00FFFF]">Design</span></h2>
                    <p className="font-sans text-[#F5F5F5]/60 text-sm mb-12">
                        Dejamos de buscar likes para empezar a buscar contratos. Instrumentos digitales de desempeño táctico.
                    </p>

                    <div className="flex items-center gap-3 bg-white/5 border border-[#00FFFF]/10 px-4 py-3 rounded-full w-fit backdrop-blur-sm">
                        <div className="w-2 h-2 rounded-full bg-[#00FFFF] animate-pulse relative">
                            <div className="absolute inset-0 bg-[#00FFFF] rounded-full animate-ping opacity-75"></div>
                        </div>
                        <span className="font-mono text-xs uppercase tracking-widest text-[#00FFFF]/80">
                            Sistema Activo
                        </span>
                    </div>
                </div>

                {/* Right Col Links */}
                <div className="flex gap-16 font-sans text-sm">
                    <div className="flex flex-col gap-4">
                        <span className="text-[#00FFFF]/50 font-mono text-xs tracking-widest uppercase mb-2">Sistemas</span>
                        <a href="#features" className="text-[#F5F5F5]/70 hover:text-[#00FFFF] transition-colors">Artefactos de Conversión</a>
                        <a href="#manifesto" className="text-[#F5F5F5]/70 hover:text-[#00FFFF] transition-colors">Manifiesto</a>
                        <a href="#pricing" className="text-[#F5F5F5]/70 hover:text-[#00FFFF] transition-colors">Planes de Gestión</a>
                    </div>

                    <div className="flex flex-col gap-4">
                        <span className="text-[#00FFFF]/50 font-mono text-xs tracking-widest uppercase mb-2">Señal</span>
                        <a href="#" className="text-[#F5F5F5]/70 hover:text-[#00FFFF] transition-colors">Transmisión LinkedIn</a>
                        <a href="#" className="text-[#F5F5F5]/70 hover:text-[#00FFFF] transition-colors">Nodos Instagram</a>
                        <a href="mailto:operaciones@fulldesign.cl" className="text-[#F5F5F5]/70 hover:text-[#00FFFF] transition-colors">Canal Directo</a>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-[#F5F5F5]/10 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
                <div className="flex flex-col items-center md:items-start pr-4">
                    <span className="font-mono text-xs text-[#F5F5F5]/60 uppercase tracking-widest mb-1">
                        FullDesign | Director: Kristian Rodríguez | Puente Alto, Chile
                    </span>
                </div>
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#00FFFF] to-[#FF00FF] text-sm">
                    Máxima conversión, puro rendimiento.
                </span>
            </div>
        </footer>
    );
}
