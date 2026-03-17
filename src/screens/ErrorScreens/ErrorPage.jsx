import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const ErrorPage = () => {
    const navigate = useNavigate();
    const containerRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            containerRef.current?.classList.add('glitching');
            setTimeout(() => containerRef.current?.classList.remove('glitching'), 300);
        }, 3500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4 overflow-hidden relative">

            {/* Grid background */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `linear-gradient(#ef4444 1px, transparent 1px), linear-gradient(90deg, #ef4444 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }}
            />

            {/* Radial glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[600px] h-[600px] rounded-full bg-red-600/10 blur-3xl" />
            </div>

            {/* Content */}
            <div
                ref={containerRef}
                className="relative z-10 text-center space-y-6"
            >
                {/* 404 */}
                <div className="relative select-none">
                    <span className="text-[clamp(7rem,20vw,14rem)] font-black leading-none text-white tracking-tighter">
                        404
                    </span>
                    {/* Red glitch layer */}
                    <span
                        className="absolute inset-0 text-[clamp(7rem,20vw,14rem)] font-black leading-none tracking-tighter text-red-500 opacity-0 glitching:opacity-100"
                        style={{ transform: 'translate(-3px, 0)', clipPath: 'polygon(0 35%, 100% 35%, 100% 55%, 0 55%)' }}
                        aria-hidden
                    >
                        404
                    </span>
                    {/* Cyan glitch layer */}
                    <span
                        className="absolute inset-0 text-[clamp(7rem,20vw,14rem)] font-black leading-none tracking-tighter text-cyan-400 opacity-0 glitching:opacity-100"
                        style={{ transform: 'translate(3px, 0)', clipPath: 'polygon(0 58%, 100% 58%, 100% 74%, 0 74%)' }}
                        aria-hidden
                    >
                        404
                    </span>
                </div>

                {/* Divider */}
                <div className="flex items-center justify-center gap-3">
                    <div className="h-px w-12 bg-red-600" />
                    <div className="h-1.5 w-1.5 rounded-full bg-red-500" />
                    <div className="h-px w-12 bg-red-600" />
                </div>

                {/* Text */}
                <div className="space-y-2">
                    <p className="text-zinc-100 text-xl font-semibold tracking-wide uppercase">
                        Page introuvable
                    </p>
                    <p className="text-zinc-500 text-sm max-w-sm mx-auto leading-relaxed">
                        La page que vous cherchez n'existe pas ou a été déplacée.
                    </p>
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                        onClick={() => navigate('/')}
                        className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold rounded transition-colors duration-200 cursor-pointer"
                    >
                        Accueil
                    </button>
                    <button
                        onClick={() => navigate(-1)}
                        className="px-6 py-2.5 border border-zinc-700 hover:border-zinc-500 text-zinc-400 hover:text-zinc-200 text-sm font-semibold rounded transition-colors duration-200 cursor-pointer"
                    >
                        Retour
                    </button>
                </div>

                {/* Error code */}
                <p className="text-zinc-700 text-xs font-mono pt-4">
                    ERR_PAGE_NOT_FOUND · 0x00000404
                </p>
            </div>
        </div>
    );
};

export default ErrorPage;