"use client";

export default function ContinuousBackground() {
    return (
        <div className="absolute inset-0 z-[-1] bg-[#0e0e0e] overflow-hidden pointer-events-none min-h-full max-w-full">
            {/* Top Glows (Hero Area) */}
            <div className="absolute top-[0%] left-[10%] w-[80vw] max-w-[800px] h-[800px] bg-blue-600/15 rounded-full blur-[120px] mix-blend-screen will-change-transform" />
            <div className="absolute top-[5%] right-[10%] w-[80vw] max-w-[900px] h-[900px] bg-purple-600/10 rounded-full blur-[150px] mix-blend-screen will-change-transform" />

            {/* Middle Glows (Build Section Area) */}
            <div className="absolute top-[30%] right-[5%] w-[70vw] max-w-[700px] h-[700px] bg-blue-500/10 rounded-full blur-[130px] will-change-transform" />
            <div className="absolute top-[45%] left-[-5%] w-[80vw] max-w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[140px] will-change-transform" />

            {/* Lower Glows (News & Footer Area) */}
            <div className="absolute top-[70%] left-[15%] w-[60vw] max-w-[600px] h-[600px] bg-blue-400/5 rounded-full blur-[120px] will-change-transform" />
            <div className="absolute bottom-[5%] right-[10%] w-[80vw] max-w-[800px] h-[800px] bg-purple-500/5 rounded-full blur-[150px] will-change-transform" />

            {/* Subtle Grain/Noise Overlay - Full Height */}
            <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'repeat',
                }}
            />
        </div>
    );
}
