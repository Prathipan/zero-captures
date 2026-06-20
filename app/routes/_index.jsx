import { useState, useEffect } from "react";
import { Link } from "@remix-run/react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Globe, Mail, ChevronLeft, ChevronRight, Send, Check, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";

export default function Index() {

  const typewriterVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const title = "Capturing the World in Motion".split("");

  const testimonials = [
    {
      id: 1,
      text: "Zero Captures transformed our brand's visual identity. The attention to detail and moody aesthetic is unparalleled.",
      author: "Sarah Jenkins, Creative Director",
    },
    {
      id: 2,
      text: "Every shot feels like a scene from a movie. Absolutely stunning work.",
      author: "Marcus Chen, Independent Filmmaker",
    },
    {
      id: 3,
      text: "The architectural photography was crisp, modern, and exactly what we needed to showcase our new studio.",
      author: "Elena Rodriguez, Lead Architect",
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-bg text-white font-sans selection:bg-accent selection:text-white">
      <Navbar />

      {/* 1. Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero_bg.png"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/50 to-bg" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            variants={typewriterVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center mb-6"
          >
            {title.map((char, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-slate-300 font-light mb-10"
          >
            A visual storybook where evocative frames meet luminous motion.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3, duration: 0.5 }}
          >
            <Link
              to="#gallery"
              className="inline-flex items-center justify-center rounded-full bg-white text-black px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] transition-transform hover:scale-105"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Portfolio
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. About Section */}
      <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <img
                src="/images/portrait.png"
                alt="Photographer Portrait"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="space-y-6"
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-accent font-semibold">Behind the Lens</h2>
            <h3 className="text-4xl md:text-5xl font-semibold">Hi, I'm Zero.</h3>
            <p className="text-lg text-slate-400 leading-relaxed">
              I specialize in capturing the essence of fleeting moments. With a focus on minimalism, cinematic lighting, and moody aesthetics, I strive to create imagery that evokes emotion and tells a compelling story.
            </p>
            <p className="text-lg text-slate-400 leading-relaxed">
              Whether it's a bustling neon-lit street or the quiet geometry of modern architecture, my goal is to reveal the extraordinary hidden within the ordinary.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. Gallery Section */}
      <section id="gallery" className="py-24 px-4 md:px-8 bg-surface/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-semibold mb-4">Selected Works</h2>
            <p className="text-slate-400">A glimpse into recent explorations.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative aspect-square overflow-hidden rounded-xl bg-surface cursor-pointer"
              >
                <img
                  src={`/images/gallery_${item}.png`}
                  alt={`Gallery Image ${item}`}
                  className="w-full h-full object-cover transition-all duration-700 ease-in-out group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="text-white font-medium uppercase tracking-widest text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-500">View Project</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Projects */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-semibold">Featured Projects</h2>
        </motion.div>

        <div className="space-y-24">
          {[
            { title: "Neon Nights", desc: "A deep dive into the cyberpunk aesthetics of modern Tokyo.", img: 1 },
            { title: "Concrete Silence", desc: "Exploring the brutalist architecture of Eastern Europe.", img: 3 }
          ].map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
            >
              <div className="w-full md:w-1/2 overflow-hidden rounded-2xl group cursor-pointer">
                <img
                  src={`/images/gallery_${project.img}.png`}
                  alt={project.title}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <h3 className="text-3xl font-semibold group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-lg">{project.desc}</p>
                <Link to="#" className="inline-flex items-center text-accent uppercase tracking-widest text-sm font-semibold hover:text-white transition-colors">
                  View full series <span className="ml-2">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4.5. Investment & Packages Section */}
      <section id="packages" className="py-32 px-6 md:px-12 bg-slate-950/40 relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 background-overlay pointer-events-none opacity-40" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20 space-y-4"
          >
            <span className="text-xs uppercase tracking-[0.4em] text-accent font-semibold px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20">
              Pricing Plans
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mt-4">
              Premium Collections
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Tailored packages crafted to preserve your lifetime memories with cinematic precision and breathtaking visual narrative.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Bronze Package",
                glowClass: "hover:shadow-[0_0_50px_rgba(217,119,6,0.15)] border-amber-500/20",
                badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
                tagline: "Essential capture of your special day",
                cameras: "Standard coverage",
                options: [
                  { price: "₹40,000", desc: "Premium Album" },
                  { price: "₹50,000", desc: "High Level Premium Album" },
                  { price: "₹60,000", desc: "2 Albums (Candid & Traditional)" }
                ],
                features: [
                  "Traditional Photography",
                  "Traditional Video",
                  "Album 12 x 36 with Calendar",
                  "Edited Video in Pendrive",
                  "Highlight Video",
                  "Reels Video",
                  "2 Photo Frames",
                  "Outdoor Photo Shoot"
                ]
              },
              {
                name: "Gold Package",
                glowClass: "hover:shadow-[0_0_50px_rgba(234,179,8,0.15)] border-yellow-500/20",
                badgeColor: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
                tagline: "Enhanced multi-angle storytelling",
                cameras: "Total 3 Cameras",
                options: [
                  { price: "₹70,000", desc: "2 High Level Premium Albums" }
                ],
                features: [
                  "Traditional Photo with Camera",
                  "Traditional Video with Camera",
                  "Candid Photo with Camera",
                  "Album 12 x 36 with Calendar",
                  "Edited Video in Pendrive",
                  "Highlight Video",
                  "Reels Video",
                  "Outdoor Photo Shoot"
                ]
              },
              {
                name: "Platinum Package",
                glowClass: "hover:shadow-[0_0_50px_rgba(56,189,248,0.2)] border-cyan-500/20",
                badgeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
                tagline: "Cinematic depth & complete coverage",
                cameras: "Total 4 Cameras",
                options: [
                  { price: "₹1,00,000", desc: "2 High Level Premium Albums" }
                ],
                features: [
                  "Traditional Photo & Traditional Video",
                  "Candid Photo & Candid Video",
                  "Album 36 x 12 with Calendar",
                  "Edited Video in Pendrive",
                  "Highlight Edited Video",
                  "Reels Video",
                  "2 Photo Frames",
                  "Outdoor Photo Shoot & Cinematic Song Shoot",
                  "Instant Photo via QR Scan Code"
                ],
                popular: true
              },
              {
                name: "Diamond Package",
                glowClass: "hover:shadow-[0_0_60px_rgba(139,92,246,0.25)] border-violet-500/25",
                badgeColor: "bg-violet-500/15 text-violet-400 border-violet-500/40",
                tagline: "The ultimate cinematic masterpiece",
                cameras: "Total 5 Cameras + Drone",
                options: [
                  { price: "₹1,20,000", desc: "Premium Production Suite" }
                ],
                features: [
                  "Traditional Photo & Traditional Video",
                  "Candid Photo & Candid Video",
                  "Aerial Drone Coverage Included",
                  "Album 36 x 12 with Calendar",
                  "Edited Video in Pendrive",
                  "Highlight Video & Reels Video",
                  "Pre & Post Photo Shoot & Cinematic Song Shoot",
                  "Instant Photo via QR Scan Code"
                ]
              }
            ].map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col justify-between rounded-3xl bg-slate-900/40 backdrop-blur-xl border p-8 transition-all duration-500 ${pkg.glowClass} ${
                  pkg.popular ? "ring-2 ring-accent animate-pulse-subtle" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-neon flex items-center gap-1 z-20">
                    <Sparkles size={12} className="animate-pulse" />
                    Most Popular
                  </div>
                )}

                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className={`inline-block text-[10px] uppercase font-bold tracking-[0.2em] px-3 py-1 rounded-full border ${pkg.badgeColor}`}>
                      {pkg.name.split(" ")[0]}
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-2">{pkg.name}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-light">{pkg.tagline}</p>
                  </div>

                  <div className="py-4 border-y border-white/5 space-y-3">
                    <div className="text-xs uppercase tracking-wider text-accent font-semibold flex items-center gap-1.5">
                      <Camera size={14} /> {pkg.cameras}
                    </div>
                    
                    <div className="space-y-2.5">
                      {pkg.options.map((opt, oIdx) => (
                        <div key={oIdx} className="flex items-baseline justify-between gap-2">
                          <span className="text-xs text-slate-400 leading-tight font-medium max-w-[60%]">{opt.desc}</span>
                          <span className="text-xl font-extrabold text-white tracking-tight shrink-0">{opt.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <ul className="space-y-3 text-sm">
                    {pkg.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-slate-300 leading-normal font-light">
                        <Check size={16} className="text-accent shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5">
                  <Link
                    to="#contact"
                    className={`w-full py-3.5 rounded-2xl text-sm font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${
                      pkg.popular
                        ? "bg-white text-black hover:bg-slate-200"
                        : "bg-slate-800/80 text-white hover:bg-slate-700 border border-white/5"
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span>Book Session</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="py-24 px-6 relative overflow-hidden bg-surface">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-sm uppercase tracking-[0.3em] text-accent font-semibold mb-16">Client Stories</h2>
          
          <div className="relative h-48 md:h-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <p className="text-xl md:text-2xl font-light italic mb-6">"{testimonials[currentTestimonial].text}"</p>
                <p className="text-sm text-slate-400 uppercase tracking-widest">{testimonials[currentTestimonial].author}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-6 mt-12">
            <button onClick={prevTestimonial} className="p-3 rounded-full border border-white/10 hover:bg-white/10 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={nextTestimonial} className="p-3 rounded-full border border-white/10 hover:bg-white/10 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Contact Section */}
      <section id="contact" className="py-32 px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-semibold mb-6">Let's Create Together</h2>
          <p className="text-slate-400 text-lg">Available for freelance opportunities and collaborations.</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-slate-400">Name</label>
              <input
                type="text"
                id="name"
                className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-slate-400">Email</label>
              <input
                type="email"
                id="email"
                className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                placeholder="john@example.com"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-slate-400">Message</label>
            <textarea
              id="message"
              rows="5"
              className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
              placeholder="Tell me about your project..."
            />
          </div>
          <button className="w-full bg-white text-black font-semibold rounded-xl px-4 py-4 flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors">
            <span>Send Message</span>
            <Send size={18} />
          </button>
        </motion.form>
      </section>

      {/* 7. Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
              <span className="font-bold text-sm">Z</span>
            </div>
            <span className="font-semibold text-xl tracking-wider">ZERO CAPTURES</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"><Camera size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"><Globe size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"><Mail size={20} /></a>
          </div>

          <p className="text-sm text-slate-500">© {new Date().getFullYear()} Zero Captures. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
