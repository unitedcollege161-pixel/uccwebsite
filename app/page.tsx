"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactForm from "@/components/Contact"

const school = {
  name: "United Community College — Handwara",
  tagline: "Skills for Everyone: Bridging Tradition, Technology, and Opportunity",
  phone: "+91 99065 20800",
  email: "unitedcollege161@gmail.com",
  addressLines: [
    "Zargar Mohalla Handwara (193221)",
    "Distt. Kupwara",
    "J & K",
  ],
};

const sectionFade = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0 } },
};

export default function Page() {
  const [showTop, setShowTop] = useState(false);
  const [heroScale, setHeroScale] = useState(1.02);


  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll);
    // subtle hero zoom effect on scroll
    const onHero = () => {
      const y = window.scrollY;
      const s = Math.max(1, 1 + Math.min(y / 4000, 0.05));
      setHeroScale(s);
    };
    window.addEventListener("scroll", onHero);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onHero);
    };
  }, []);

  return (
    <main className="min-h-screen text-slate-900 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/75 backdrop-blur-md border-b">
        <div className="max-w-6xl mx-auto flex items-center gap-4 p-4">
          <a href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="UCC logo" width={56} height={56} className="rounded-md" />
            <div>
              <div className="font-semibold text-slate-900 leading-tight">United Community College</div>
              <div className="text-xs text-slate-500">Handwara</div>
            </div>
          </a>

          <nav className="ml-auto hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:text-blue-600 transition">About</a>
            {/* <a href="#programs" className="hover:text-blue-600 transition">Programs</a> */}
            <a href="#offerings" className="hover:text-blue-600 transition">Offerings</a>
            <a href="#contact" className="px-3 py-2 rounded-md bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold">Get in touch</a>
          </nav>

          {/* mobile nav CTA */}
          <div className="ml-auto md:hidden">
            <a href="#contact" className="px-3 py-2 rounded-md bg-blue-600 text-white font-semibold text-sm">Contact</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="h-[65vh] md:h-[75vh] w-full relative overflow-hidden"
        >
          <motion.div
            style={{ scale: heroScale }}
            transition={{ ease: "linear", duration: 6 }}
            className="absolute inset-0"
          >
            <Image src="/hero.jpg" alt="Campus" fill className="object-cover object-center" priority />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/18 to-black/55" />
          </motion.div>

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-6xl mx-auto px-6 md:px-8">
              <motion.span initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="inline-block bg-white/10 text-white px-3 py-1 rounded-full text-sm font-semibold">Official • Institute</motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, type: "spring", stiffness: 70 }}
                className="mt-6 text-3xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg"
              >
                {school.name}
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.38 }} className="mt-3 text-lg md:text-xl text-white/90 max-w-3xl">
                {school.tagline}
              </motion.p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 flex flex-wrap gap-3">
                <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} href="#contact" className="inline-flex items-center gap-2 bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold shadow">
                  Contact Us
                </motion.a>

                <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} href="#offerings" className="inline-flex items-center gap-2 border border-white/30 text-white px-4 py-2 rounded-lg">
                  Explore Offerings
                </motion.a>

                {/* <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} href="#programs" className="inline-flex items-center gap-2 text-sm text-white/90 px-3 py-2 rounded-lg">Admission Enquiry</motion.a> */}
              </motion.div>
            </div>
          </div>

          {/* decorative wave bottom */}
          <div className="absolute -bottom-1 left-0 right-0 pointer-events-none">
            <svg viewBox="0 0 1440 80" className="w-full h-20" preserveAspectRatio="none">
              <path d="M0,40 C200,80 500,0 720,40 C940,80 1240,0 1440,40 L1440 100 L0 100 Z" fill="white" />
            </svg>
          </div>
        </motion.div>
      </section>

      {/* About + Quick facts */}
      <motion.section id="about" className="max-w-6xl mx-auto px-6 py-12 -mt-2" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={stagger}>
        <div className="grid md:grid-cols-3 gap-6 items-start">
          <motion.div className="md:col-span-2" variants={sectionFade}>
            <h2 className="text-2xl font-bold text-slate-900">What We Do</h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              Welcome to our institute, a unique center dedicated to transforming lives through skill development. We offer a diverse curriculum blending traditional arts with modern industry needs — from Sozni and hand embroidery to computer skills and plumbing & solar technician training. We are committed to social upliftment and provide free training to underprivileged and disabled learners.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <motion.div className="flex gap-3 items-start" variants={sectionFade}>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <svg width="20" height="20" viewBox="0 0 24 24" className="text-blue-600"><path d="M12 2L2 7l10 5 10-5-10-5z" fill="currentColor"/></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Free training & upliftment</h4>
                  <p className="text-sm text-slate-600">Fully funded programs for needy and disabled individuals.</p>
                </div>
              </motion.div>

              <motion.div className="flex gap-3 items-start" variants={sectionFade}>
                <div className="p-3 bg-emerald-50 rounded-lg">
                  <svg width="20" height="20" viewBox="0 0 24 24" className="text-emerald-600"><path d="M12 2L2 7l10 5 10-5-10-5z" fill="currentColor"/></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Trades & Green Tech</h4>
                  <p className="text-sm text-slate-600">Plumber & solar technician programs with hands-on mentorship.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.aside className="p-6 bg-white rounded-xl shadow" variants={sectionFade}>
            <h3 className="text-lg font-semibold text-slate-800">Quick facts</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {/* <li>• Established: 2005</li> */}
              <li>• Grades / Programs: Multi-disciplinary</li>
              <li>• Free training for vulnerable groups</li>
              <li>• Focus: Traditional crafts, digital skills, trades</li>
            </ul>

            <div className="mt-4 border-t pt-4 text-sm text-slate-600">
              <div><strong>Phone:</strong> <a href={`tel:${school.phone.replace(/\s+/g, "")}`} className="text-blue-600">{school.phone}</a></div>
              <div className="mt-1"><strong>Email:</strong> <a href={`mailto:${school.email}`} className="text-blue-600">{school.email}</a></div>
            </div>
          </motion.aside>
        </div>
      </motion.section>

      {/* Offerings cards (staggered) */}
      <motion.section id="offerings" className="bg-slate-50 py-12" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={stagger}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.h3 className="text-center text-sm text-blue-600 font-semibold" variants={sectionFade}>• OUR OFFERING •</motion.h3>
          <motion.h2 className="text-3xl text-center font-bold mt-4" variants={sectionFade}>What We Offer</motion.h2>

          <motion.div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6" variants={stagger}>
            {[
              { title: "Traditional Crafts", desc: "Sozni, hand embroidery — preserve local heritage." },
              { title: "Digital Skills", desc: "Computer literacy, design, and modern tools." },
              { title: "Trades", desc: "Plumber training with hands-on placements." },
              { title: "Green Tech", desc: "Solar technician programs for the new economy." },
            ].map((c, i) => (
              <motion.article
                key={i}
                variants={{ hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.1}}
                whileHover={{ y: -8, scale: 1.02 }}
                className="p-6 bg-white rounded-2xl shadow hover:shadow-xl transform transition"
              >
                <div className="h-14 w-14 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600 text-xl font-bold">
                  {i + 1}
                </div>
                <h4 className="mt-4 font-semibold text-slate-900">{c.title}</h4>
                <p className="mt-2 text-sm text-slate-600">{c.desc}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Mission / Vision with illustration */}
      <motion.section className="max-w-6xl mx-auto px-6 py-12" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={stagger}>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div variants={sectionFade}>
            <h3 className="text-2xl font-bold">Our Mission</h3>
            <p className="mt-4 text-slate-700 leading-relaxed">To equip learners with practical and cultural skills that deliver dignity, livelihood and resilience.</p>

            <h3 className="text-2xl font-bold mt-8">Our Vision</h3>
            <p className="mt-4 text-slate-700 leading-relaxed">A community where traditions and technology coexist, enabling every learner to build a stable future.</p>
          </motion.div>

          <motion.div variants={sectionFade} className="w-full">
            <div className="w-full bg-gradient-to-tr from-blue-50 to-white rounded-2xl p-6 shadow">
              <Image src="/illustration.png" alt="illustration" width={520} height={300} className="object-contain" />
            </div>
          </motion.div>
        </div>
      </motion.section>

      <section id="contact" className="bg-slate-50 py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
        {/* Left info */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Get in Touch</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Have questions about admissions, programs, or our mission? Reach out
            and our team will get back to you as soon as possible.
          </p>

          <div className="mt-6 space-y-3 text-slate-700">
            <p>
              <strong>Phone:</strong>{" "}
              <a href="tel:+919906520800" className="text-blue-600 hover:underline">
                +91 99065 20800
              </a>
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:unitedcollege161@gmail.com"
                className="text-blue-600 hover:underline"
              >
                unitedcollege161@gmail.com
              </a>
            </p>
            <p>
              <strong>Address:</strong> <br />
              Zargar Mohalla Handwara (193221),<br />
              Distt. Kupwara, <br />
              J & K
            </p>
          </div>
        </div>

        {/* Right form */}
        <ContactForm />
      </div>
    </section>

      <footer className="py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} United Community College — Handwara
      </footer>

      {/* Go to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            aria-label="Go to top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed right-5 bottom-8 z-50 p-3 rounded-full bg-blue-600 text-white shadow-lg"
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>

      <style jsx>{`
        /* small helper for reveal class when not using framer for everything */
        .reveal { opacity: 0; transform: translateY(12px); transition: all .6s cubic-bezier(.2,.9,.3,1); }
        .reveal.show { opacity: 1; transform: none; }
      `}</style>
    </main>
  );
}
