"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Github, Linkedin, Mail } from "lucide-react";

const developers = [
  ...[
    {
      name: "Vinit Surve",
      title: "Full Stack Developer",
      affiliation: "GDG OC Organizer • GDG Cloud Mumbai Member",
      image: "/Vinit Surve.jpg",
      github: "https://github.com/VinitSurve",
      linkedin: "https://www.linkedin.com/in/surve-vinit/",
      email: "survevinit56@gmail.com",
    },
    {
      name: "Abdullah Shaikh",
      title: "UI UX Designer",
      affiliation: "GDG Cloud Mumbai Member",
      image: "/Abdullah Shaikh.jpeg",
      github: "https://github.com/elite24shaikh",
      linkedin: "https://www.linkedin.com/in/abdullahs24",
      email: "hello.abdullabdev@gmail.com",
    },
    {
      name: "Yash Agrawal",
      title: "Developer & Data Scientist",
      affiliation: "GDG Cloud Mumbai Member",
      image: "/yash-agrawal.jpg",
      github: "https://github.com/agrawal-yash",
      linkedin: "https://www.linkedin.com/in/yash-agrawal04",
      email: "agrawal.yash.g@gmail.com",
    },
    {
      name: "Siddharth Reddy",
      title: "Full Stack Dev & Editor",
      affiliation: "GDG Cloud Mumbai Member",
      image: "/Siddharth Reddy.jpg",
      github: "https://github.com/SidReddy-24",
      linkedin: "https://www.linkedin.com/in/the-siddharth-reddy",
      email: "sidreddy.onwork@gmail.com",
    }
  ],
  ...[
    {
      name: "Durgesh Keshri",
      title: "GDG Cloud Mumbai Member, Call me for swags",
      affiliation: "",
      image: "/Durgesh Keshri.jpg",
      github: "https://github.com/Durgeshkeshri",
      linkedin: "https://www.linkedin.com/in/durgesh-keshri-89712b201/",
      email: "durgeshkeshri7@gmail.com",
    },
    {
      name: "Nupur Bhoir",
      title: "UI UX & Graphics Designer",
      affiliation: "GDG Cloud Mumbai Member",
      image: "/Nupur Bhoir.jpg",
      github: "https://github.com/Nupurbhoir",
      linkedin: "https://www.linkedin.com/in/nupur-bhoir-ab1499329/",
      email: "nupurbhoir21@gmail.com",
    },
    {
      name: "Grishma Thakare",
      title: "Full Stack Dev",
      affiliation: "GDG Cloud Mumbai Member",
      image: "/Grishma Thakur.jpeg",
      github: "https://github.com/grishma-blip",
      linkedin: "https://www.linkedin.com/in/grishma-thakare-793732285/",
      email: "grishmathakare21@gmail.com",
    }
  ]
];

export default function DevelopersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [animationComplete, setAnimationComplete] = useState(false);
  const [activeDevId, setActiveDevId] = useState<string | null>(null);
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

    const cards = Array.from(cardsRef.current?.querySelectorAll('.developer-card') || []) as HTMLElement[];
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

  const row1 = developers.slice(0, 4);
  const row2 = developers.slice(4, 7);

  return (
    <section id="team" ref={sectionRef} className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-extralight text-white tracking-[0.2em] uppercase mb-4">
            TEAM
          </h2>
          <p className="text-gray-400 text-lg">
            Meet the team behind this Website
          </p>
        </div>

        <div className="space-y-4 sm:gap-4 md:space-y-6">
          {/* Row 1: 4 Cards */}
          <div
            ref={cardsRef}
            className={`flex flex-wrap justify-center md:grid md:grid-cols-4 gap-3 sm:gap-4 transition-opacity duration-1000 ${animationComplete ? 'opacity-100' : 'opacity-0'
              }`}
          >
            {row1.map((p, i) => (
              <div
                key={`row1-${i}`}
                onClick={() => setActiveDevId(activeDevId === `row1-${i}` ? null : `row1-${i}`)}
                className="developer-card group relative aspect-[4/5] w-[calc(50%-6px)] sm:w-[calc(50%-8px)] md:w-auto overflow-hidden bg-zinc-900 cursor-pointer"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className={`w-full h-full object-cover grayscale transition-all duration-500 ease-in-out group-hover:grayscale-0 group-hover:scale-105 ${activeDevId === `row1-${i}` ? 'grayscale-0 scale-105' : ''}`}
                />

                <div className={`absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${activeDevId === `row1-${i}` ? 'opacity-100' : ''}`}>
                  <div className={`transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ${activeDevId === `row1-${i}` ? 'translate-y-0' : ''}`}>
                    <div className="text-[#ff0000] font-bold text-sm sm:text-base md:text-lg leading-tight">
                      {p.name}
                    </div>
                    <div className="text-gray-300 text-[10px] sm:text-xs mt-0.5 mb-3 line-clamp-2">
                      {p.title}{p.affiliation ? ` · ${p.affiliation}` : ''}
                    </div>

                    <div className="flex gap-2 relative z-20" onClick={(e) => e.stopPropagation()} onTouchStart={(e) => e.stopPropagation()}>
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block p-1.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github className="w-4 h-4 text-white" />
                        </a>
                      )}
                      {p.linkedin && (
                        <a
                          href={p.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block p-1.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Linkedin className="w-4 h-4 text-white" />
                        </a>
                      )}
                      {p.email && (
                        <a
                          href={`mailto:${p.email}`}
                          className="inline-block p-1.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Mail className="w-4 h-4 text-white" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 border border-white/5 opacity-50 pointer-events-none"></div>
              </div>
            ))}
          </div>

          {/* Row 2: 3 Cards Centered */}
          <div
            className={`flex justify-center transition-opacity duration-1000 ${animationComplete ? 'opacity-100' : 'opacity-0'
              }`}
          >
            <div className="flex flex-wrap justify-center md:grid md:grid-cols-3 gap-3 sm:gap-4 w-full lg:w-[75%]">
              {row2.map((p, i) => (
                <div
                  key={`row2-${i}`}
                  onClick={() => setActiveDevId(activeDevId === `row2-${i}` ? null : `row2-${i}`)}
                  className="developer-card group relative aspect-[4/5] w-[calc(50%-6px)] sm:w-[calc(50%-8px)] md:w-auto overflow-hidden bg-zinc-900 cursor-pointer"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className={`w-full h-full object-cover grayscale transition-all duration-500 ease-in-out group-hover:grayscale-0 group-hover:scale-105 ${activeDevId === `row2-${i}` ? 'grayscale-0 scale-105' : ''}`}
                  />

                  <div className={`absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${activeDevId === `row2-${i}` ? 'opacity-100' : ''}`}>
                    <div className={`transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ${activeDevId === `row2-${i}` ? 'translate-y-0' : ''}`}>
                      <div className="text-[#ff0000] font-bold text-sm sm:text-base md:text-lg leading-tight">
                        {p.name}
                      </div>
                      <div className="text-gray-300 text-[10px] sm:text-xs mt-0.5 mb-3 line-clamp-2">
                        {p.title}{p.affiliation ? ` · ${p.affiliation}` : ''}
                      </div>

                      <div className="flex gap-2 relative z-20" onClick={(e) => e.stopPropagation()} onTouchStart={(e) => e.stopPropagation()}>
                        {p.github && (
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block p-1.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Github className="w-4 h-4 text-white" />
                          </a>
                        )}
                        {p.linkedin && (
                          <a
                            href={p.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block p-1.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Linkedin className="w-4 h-4 text-white" />
                          </a>
                        )}
                        {p.email && (
                          <a
                            href={`mailto:${p.email}`}
                            className="inline-block p-1.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Mail className="w-4 h-4 text-white" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 border border-white/5 opacity-50 pointer-events-none"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
