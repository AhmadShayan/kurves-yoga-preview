"use client";
import { motion } from "framer-motion";

const shots = [
  { src: "/photos/studio-1.jpg", span: "md:col-span-2 md:row-span-2" },
  { src: "/photos/studio-2.jpg", span: "" },
  { src: "/photos/studio-3.jpg", span: "" },
  { src: "/photos/studio-4.jpg", span: "md:col-span-2" },
  { src: "/photos/studio-5.jpg", span: "md:row-span-2" },
  { src: "/photos/studio-6.jpg", span: "md:col-span-2" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-28 bg-sage-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="text-xs uppercase tracking-[0.25em] text-rose font-semibold">
            Inside the Studio
          </div>
          <h2 className="mt-4 font-display text-5xl lg:text-6xl font-medium text-cream leading-[1.05]">
            Step inside. Slow down.
          </h2>
          <p className="mt-5 text-cream/75 text-lg leading-relaxed">
            Natural light, warm wood, soft textiles — the space was built to
            feel like a long exhale the moment you walk in.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
          {shots.map((s, i) => (
            <motion.div
              key={s.src}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.07 }}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-3xl bg-cover bg-center shadow-2xl ${s.span}`}
              style={{ backgroundImage: `url(${s.src})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/60 via-transparent to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
