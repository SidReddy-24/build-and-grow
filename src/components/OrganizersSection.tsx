"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const mumbaiOrganizers = [
  { name: "Abhishek Sharma", role: "Lead Cloud Engineer", company: "", image: "/abhishek_sharma_RQClIHO.webp", profile: "#" },
  { name: "Niharika Dhanik", role: "Cloud Engineer", company: "", image: "/niharika_dhanik_ivuUui4.webp", profile: "#" },
  { name: "Rushabh Mahale", role: "Cloud Engineer", company: "Searce inc", image: "/rushabh_mahale_N4nLK69.webp", profile: "#" },
  { name: "Nikunj Shah", role: "Sr. AVP- India & Mauritius", company: "Winjit Tech", image: "/nikunj_shah_3SB4kkE.webp", profile: "#" }
];

const puneOrganizers = [
  { name: "Antrixsh Gupta", role: "GDG Organizer", company: "", image: "/antrixsh_gupta_imgupscaler.ai_V1(Fast)_2K.png", profile: "#" },
  { name: "Pratik Kale", role: "Co-Organizer", company: "Impulsive Web", image: "/pratik_kale_JE4xYmT_imgupscaler.ai_V1(Fast)_2K.png", profile: "#" },
  { name: "Dnyanada Mahajan", role: "Co Organizer", company: "Gen Digital - NortonLifeLock", image: "/dnyanada_mahajan_imgupscaler.ai_V1(Fast)_2K.png", profile: "#" },
  { name: "Vatsal Jain", role: "Event Organizer", company: "vConstruct Pvt Ltd", image: "/vatsal_jain_9uuB5SU_imgupscaler.ai_V1(Fast)_2K.png", profile: "#" }
];

export default function OrganizersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [animationComplete, setAnimationComplete] = useState(false);
  const [activeOrganizerId, setActiveOrganizerId] = useState<string | null>(null);
  const hasPlayedRef = useRef(false);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || hasPlayedRef.current) {
      setAnimationComplete(true);
      return;
    }

    hasPlayedRef.current = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animationComplete) {
            setAnimationComplete(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [animationComplete]);

  useEffect(() => {
    if (!animationComplete) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const cards = Array.from(cardsRef.current?.querySelectorAll('.organizer-card') || []) as HTMLElement[];
    if (cards.length === 0) return;

    gsap.set(cards, { opacity: 0, y: 50 });
    gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power4.out',
      stagger: 0.1,
      delay: 0.2
    });

  }, [animationComplete]);

  return (
    <section id="organizers" ref={sectionRef} className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-extralight text-white tracking-[0.2em] uppercase mb-4">
            ORGANIZERS
          </h2>
        </div>

        <div className="space-y-20">
          {/* Mumbai Section */}
          <div>
            <h3 className="text-2xl md:text-3xl font-light text-white tracking-[0.1em] uppercase mb-8 border-b border-white/10 pb-4">
              GDG Cloud Mumbai
            </h3>
            <div
              className={`grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 transition-opacity duration-1000 ${animationComplete ? 'opacity-100' : 'opacity-0'
                }`}
            >
              {mumbaiOrganizers.map((p, i) => (
                <div
                  key={`mumbai-${i}`}
                  onClick={() => setActiveOrganizerId(activeOrganizerId === `mumbai-${i}` ? null : `mumbai-${i}`)}
                  className="organizer-card group relative aspect-[4/5] overflow-hidden bg-zinc-900 cursor-pointer"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className={`w-full h-full object-cover grayscale transition-all duration-500 ease-in-out group-hover:grayscale-0 group-hover:scale-105 ${activeOrganizerId === `mumbai-${i}` ? 'grayscale-0 scale-105' : ''}`}
                  />
                  <div className={`absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${activeOrganizerId === `mumbai-${i}` ? 'opacity-100' : ''}`}>
                    <div className={`transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ${activeOrganizerId === `mumbai-${i}` ? 'translate-y-0' : ''}`}>
                      <div className="text-[#ff0000] font-bold text-sm sm:text-base md:text-lg leading-tight">
                        {p.name}
                      </div>
                      <div className="text-gray-300 text-[10px] sm:text-xs mt-0.5 line-clamp-2">
                        {p.role}{p.company ? ` · ${p.company}` : ''}
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 border border-white/5 opacity-50"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Pune Section */}
          <div>
            <h3 className="text-2xl md:text-3xl font-light text-white tracking-[0.1em] uppercase mb-8 border-b border-white/10 pb-4">
              GDG Cloud Pune
            </h3>
            <div
              className={`grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 transition-opacity duration-1000 ${animationComplete ? 'opacity-100' : 'opacity-0'
                }`}
            >
              {puneOrganizers.map((p, i) => (
                <div
                  key={`pune-${i}`}
                  onClick={() => setActiveOrganizerId(activeOrganizerId === `pune-${i}` ? null : `pune-${i}`)}
                  className="organizer-card group relative aspect-[4/5] overflow-hidden bg-zinc-900 cursor-pointer"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className={`w-full h-full object-cover grayscale transition-all duration-500 ease-in-out group-hover:grayscale-0 group-hover:scale-105 ${activeOrganizerId === `pune-${i}` ? 'grayscale-0 scale-105' : ''}`}
                  />
                  <div className={`absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${activeOrganizerId === `pune-${i}` ? 'opacity-100' : ''}`}>
                    <div className={`transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ${activeOrganizerId === `pune-${i}` ? 'translate-y-0' : ''}`}>
                      <div className="text-[#ff0000] font-bold text-sm sm:text-base md:text-lg leading-tight">
                        {p.name}
                      </div>
                      <div className="text-gray-300 text-[10px] sm:text-xs mt-0.5 line-clamp-2">
                        {p.role}{p.company ? ` · ${p.company}` : ''}
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 border border-white/5 opacity-50"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
