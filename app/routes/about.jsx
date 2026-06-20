import { useEffect } from "react";
import Navbar from "../components/Navbar";

export default function About() {
  useEffect(() => {
    const timeline = document.querySelectorAll(".timeline-step");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.25 }
    );
    timeline.forEach((item) => observer.observe(item));
  }, []);

  return (
    <div className="min-h-screen bg-bg text-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <section className="space-y-4 pb-12">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-400">About</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">The story behind Zero Captures</h1>
          <p className="overflow-hidden whitespace-nowrap border-r-2 border-white/70 pr-2 text-lg text-slate-200 tracking-wide animate-typewriter sm:text-xl">
            Crafting elegant photography narratives through light, shadow, and motion.
          </p>
          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 p-8 shadow-neon">
            <p className="text-lg leading-relaxed text-slate-300">
              Zero Captures began with a single moment: the urge to freeze light and emotion into clean, cinematic frames. Every shoot is an intimate exploration of quiet spaces, moody color palettes, and the hidden rhythm of everyday life.
            </p>
            <div className="mt-8 overflow-hidden border-t border-white/10 pt-8">
              <p className="max-w-3xl text-slate-200">
                This portfolio is designed to feel immersive and effortless. From parallax motion to soft reveal animations, every detail supports the visual journey — not distract from it.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-10">
          {[
            { year: "2018", title: "First steps", text: "Started with a vintage film camera and a passion for stark landscapes." },
            { year: "2020", title: "Creative evolution", text: "Developed a signature dark aesthetic with bold contrast and quiet storytelling." },
            { year: "2022", title: "Editorial work", text: "Collaborated with fashion brands and editorial shoots focused on atmosphere." },
            { year: "2024", title: "Zero Captures", text: "Launched a refined portfolio experience for immersive photography presentations." },
          ].map((step, index) => (
            <div
              key={step.year}
              className="timeline-step opacity-0 transform transition duration-700 ease-out"
              style={{ animation: `revealUp 0.9s ease forwards`, animationDelay: `${index * 140}ms` }}
            >
              <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-slate-950/70 p-8 shadow-xl">
                <div className="flex items-center gap-4 text-slate-400">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent font-semibold">{step.year}</span>
                  <h2 className="text-2xl font-semibold text-white">{step.title}</h2>
                </div>
                <p className="text-slate-300">{step.text}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
