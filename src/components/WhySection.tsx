import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, XCircle, Target, Award, Users, Lightbulb } from "lucide-react";

function AnimatedSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function WhySection() {
  const roles = [
    "Inspirator bagi siswa dan masyarakat",
    "Narasumber dan praktisi pendidikan",
    "Creator konten edukatif",
    "Trainer dan fasilitator pembelajaran",
    "Representasi profesional sekolah di ruang digital",
  ];

  const challenges = [
    "Belum percaya diri berbicara di depan publik maupun kamera",
    "Belum memiliki personal branding profesional",
    "Belum memiliki media digital untuk memperkenalkan kompetensinya",
    "Kesulitan memanfaatkan teknologi AI dan website untuk pengembangan karier",
  ];

  const objectives = [
    { icon: Target, text: "Berkomunikasi lebih percaya diri dan profesional" },
    { icon: Award, text: "Membangun citra diri sebagai guru inspiratif" },
    { icon: Users, text: "Membuat video personal branding yang menarik" },
    { icon: Globe, text: "Memiliki website personal branding profesional" },
    { icon: Lightbulb, text: "Memiliki website layanan Open Class, Training, Seminar, atau Lecture" },
    { icon: Zap, text: "Memanfaatkan AI dan Vibe Coding untuk membangun media promosi diri secara cepat" },
  ];

  return (
    <>
      {/* WHY IMPORTANT */}
      <section id="mengapa" className="py-20 sm:py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                MENGAPA WORKSHOP INI <span className="gradient-text">PENTING?</span>
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Di era digital, guru tidak hanya berperan sebagai pendidik di dalam kelas, tetapi juga sebagai:
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <AnimatedSection delay={0.1}>
              <div className="glass-card rounded-2xl p-8 h-full">
                <h3 className="text-xl font-bold text-accent mb-6 flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6" />
                  Peran Guru di Era Digital
                </h3>
                <div className="space-y-4">
                  {roles.map((role, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3"
                    >
                      <span className="text-accent mt-1">✅</span>
                      <span className="text-slate-300">{role}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="glass-card rounded-2xl p-8 h-full border-red-500/10">
                <h3 className="text-xl font-bold text-red-400 mb-6 flex items-center gap-2">
                  <XCircle className="w-6 h-6" />
                  Tantangan yang Dihadapi
                </h3>
                <div className="space-y-4">
                  {challenges.map((challenge, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3"
                    >
                      <span className="text-red-400 mt-1 text-sm">●</span>
                      <span className="text-slate-300">{challenge}</span>
                    </motion.div>
                  ))}
                </div>
                <p className="mt-6 text-slate-400 text-sm italic">
                  Melalui workshop ini, peserta akan belajar sekaligus langsung menghasilkan karya digital yang siap digunakan.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-4xl mx-auto" />

      {/* OBJECTIVES */}
      <section id="tujuan" className="py-20 sm:py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light to-primary" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                TUJUAN <span className="gradient-text">WORKSHOP</span>
              </h2>
              <p className="text-slate-400">Setelah mengikuti workshop, peserta mampu:</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((obj, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="glass-card rounded-xl p-6 hover:border-accent/30 transition-all duration-300 h-full"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <obj.icon className="w-6 h-6 text-accent" />
                  </div>
                  <p className="text-slate-300 leading-relaxed">{obj.text}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Zap(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

function Globe(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
